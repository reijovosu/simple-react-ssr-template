import express from "express";
import { tryCatch } from "@lib/utils/tryCatch";
import fs from "fs";
import path from "path";
import { RenderFn } from "@types";

const isProd = process.env.NODE_ENV === "production";

async function startServer() {
  const app = express();
  let vite: any;

  if (!isProd) {
    const { result: viteServer, error: viteError } = await tryCatch(
      import("vite").then(({ createServer }) =>
        createServer({
          root: path.resolve("src/frontend"),
          server: { middlewareMode: true },
          appType: "custom",
          configFile: path.resolve("vite.config.ts"),
        }),
      ),
    );
    if (viteError) {
      console.error("Failed to start Vite:", viteError);
      process.exit(1);
    }
    vite = viteServer;
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve("dist/public"), { index: false }));
  }

  // 1️⃣ API routes
  app.use("/api", async (req, res, next) => {
    let apiModule: any;

    if (!isProd) {
      const { result, error } = await tryCatch(
        vite.ssrLoadModule("./src/backend/index.ts"),
      );
      if (error) {
        if (!isProd) vite.ssrFixStacktrace(error);
        console.error("API ERROR:", error);
        res.status(500).json({ error: error.message });
        return;
      }
      apiModule = result;
    } else {
      const { result, error } = await tryCatch(
        import("./src/backend/index.js"),
      );
      if (error) {
        console.error("API ERROR:", error);
        res.status(500).json({ error: error.message });
        return;
      }
      apiModule = result;
    }

    apiModule?.default ? apiModule.default(req, res, next) : next();
  });

  if (!isProd) {
    app.use(express.static(path.resolve("public"), { index: false }));
  }

  // 2️⃣ SSR handler LAST
  app.use(async (req, res, next) => {
    if (res.headersSent) return;
    console.log("SSR RUNNING", req.url);

    const url = req.originalUrl;
    let template: string;
    let render: RenderFn;

    if (!isProd) {
      const { result: templateRaw, error: readError } = await tryCatch(
        Promise.resolve(
          fs.readFileSync(path.resolve("src/frontend/index.html"), "utf-8"),
        ),
      );
      if (readError) {
        console.error("SSR ERROR:", readError);
        res.status(500).end(readError.stack);
        return;
      }

      const { result: transformedTemplate, error: transformError } =
        await tryCatch<string>(vite.transformIndexHtml(url, templateRaw));
      if (transformError) {
        vite.ssrFixStacktrace(transformError);
        console.error("SSR ERROR:", transformError);
        res.status(500).end(transformError.stack);
        return;
      }
      template = transformedTemplate;

      const { result: mod, error: modError } = await tryCatch<{
        render: RenderFn;
      }>(vite.ssrLoadModule("/entry-server.tsx"));
      if (modError) {
        vite.ssrFixStacktrace(modError);
        console.error("SSR ERROR:", modError);
        res.status(500).end(modError.stack);
        return;
      }
      render = mod.render;
    } else {
      const { result: templateRaw, error: readError } = await tryCatch(
        Promise.resolve(
          fs.readFileSync(path.resolve("dist/public/index.html"), "utf-8"),
        ),
      );
      if (readError) {
        console.error("SSR ERROR:", readError);
        res.status(500).end(readError.stack);
        return;
      }
      template = templateRaw;

      const __dirname = path.dirname(new URL(import.meta.url).pathname);
      const { result: mod, error: modError } = await tryCatch(
        import(path.join(__dirname, "entry-server.js")),
      );
      if (modError) {
        console.error("SSR ERROR:", modError);
        res.status(500).end(modError.stack);
        return;
      }
      render = mod.render;
    }

    app.set("trust proxy", true);

    const origin = `${req.protocol}://${req.get("host")}`;

    const { result: rendered, error: renderError } = await tryCatch(
      Promise.resolve(render(url, origin)),
    );

    if (renderError) {
      if (!isProd) vite.ssrFixStacktrace(renderError);
      console.error("SSR ERROR:", renderError);
      res.status(500).end(renderError.stack);
      return;
    }

    const { html: appHtml, status, head } = rendered;

    const html = template
      .replace("<!--app-head-->", head ?? "")
      .replace("<!--app-html-->", appHtml)
      .replace(
        "</body>",
        `<script>window.__STATIC_ROUTER_DATA__ = ${JSON.stringify(
          rendered.hydrationData,
        )}</script></body>`,
      );

    res.status(status).set({ "Content-Type": "text/html" }).end(html);
  });

  const { error: listenError } = await tryCatch(
    new Promise<void>((resolve) =>
      app.listen(3000, () => {
        console.log("🚀 http://localhost:3000");
        resolve();
      }),
    ),
  );

  if (listenError) {
    console.error("Failed to start server:", listenError);
    process.exit(1);
  }
}

startServer();
