import express from "express";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import path from "path";

const isProd = process.env.NODE_ENV === "production";

async function startServer() {
  const app = express();

  let vite: any;

  if (!isProd) {
    const { createServer } = await import("vite");
    vite = await createServer({
      root: path.resolve("src/frontend"),
      server: { middlewareMode: true },
      appType: "custom",
    });
    app.use(vite.middlewares);
  } else {
    // Prod mode - serve static built files
    app.use(express.static(path.resolve("dist/public")));
  }

  // 1️⃣ API routes
  app.use("/api", async (req, res, next) => {
    try {
      let apiModule;
      if (!isProd) {
        apiModule = await vite.ssrLoadModule("/src/backend/index.ts");
      } else {
        apiModule = await import("./src/backend/index.js");
      }
      if (apiModule.default) {
        apiModule.default(req, res, next);
      } else {
        next();
      }
    } catch (e: any) {
      if (!isProd) vite.ssrFixStacktrace(e);
      console.error("API ERROR:", e);
      res.status(500).json({ error: e.message });
    }
  });

  if (!isProd) {
    // 3️⃣ Static files (dev only, prod already served above)
    app.use(express.static(path.resolve("public"), { index: false }));
  }

  // 4️⃣ SSR handler LAST
  app.use(async (req, res, next) => {
    if (res.headersSent) return;
    console.log("SSR RUNNING", req.url);
    try {
      const url = req.originalUrl;
      let template: string;
      let render: (url: string) => { html: string; status: number };

      if (!isProd) {
        template = fs.readFileSync(
          path.resolve("src/frontend/index.html"),
          "utf-8",
        );
        template = await vite.transformIndexHtml(url, template);
        const mod = await vite.ssrLoadModule("/entry-server.tsx");
        render = mod.render;
      } else {
        template = fs.readFileSync(
          path.resolve("dist/public/index.html"),
          "utf-8",
        );
        const __dirname = path.dirname(new URL(import.meta.url).pathname);
        const mod = await import(path.join(__dirname, "entry-server.js"));
        render = mod.render;
      }

      const { html: appHtml, status } = render(url);
      const html = template.replace("<!--app-html-->", appHtml);
      res.status(status).set({ "Content-Type": "text/html" }).end(html); // 👈 use status
    } catch (e: any) {
      if (!isProd) vite.ssrFixStacktrace(e);
      console.error("SSR ERROR:", e);
      res.status(500).end(e.stack);
    }
  });

  app.listen(3000, () => {
    console.log("🚀 http://localhost:3000");
  });
}

startServer();
