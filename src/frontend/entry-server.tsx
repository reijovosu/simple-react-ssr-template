import React from "react";
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
} from "react-router";
import { renderToString } from "react-dom/server";
import { routes } from "./routes";

export const render = async (url: string, origin: string) => {
  const { query, dataRoutes } = createStaticHandler(routes);

  const request = new Request(new URL(url, origin));
  const context = await query(request);

  // Redirects / thrown Responses
  if (context instanceof Response) {
    return {
      html: "",
      status: context.status,
      head: "",
      hydrationData: null,
      headers: Object.fromEntries(context.headers.entries()),
    };
  }

  const router = createStaticRouter(dataRoutes, context);

  const html = renderToString(
    <StaticRouterProvider router={router} context={context} />,
  );

  return {
    html,
    status: context.statusCode ?? 200,
    head: "",
    hydrationData: context,
  };
};
