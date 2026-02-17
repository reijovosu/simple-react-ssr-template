import React, { createContext, useContext } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";
import "./index.css";

export const StatusContext = createContext<{ status: number }>({ status: 200 });

export type RenderFn = (url: string) => { html: string; status: number };

export function render(url: string): { html: string; status: number } {
  const statusRef = { status: 200 }; // 👈 fresh object every call

  const html = renderToString(
    <StatusContext.Provider value={statusRef}>
      <StaticRouter location={url}>
        <App onStatusChange={(code) => (statusRef.status = code)} />
      </StaticRouter>
    </StatusContext.Provider>,
  );

  return { html, status: statusRef.status };
}
