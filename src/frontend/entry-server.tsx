import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";

export function render(url: string): { html: string; status: number } {
  let status = 200;

  const html = renderToString(
    <StaticRouter location={url}>
      <App onStatusChange={(code) => (status = code)} />
    </StaticRouter>,
  );

  return { html, status };
}
