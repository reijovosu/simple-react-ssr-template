import React, { createContext, useContext } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";
import "./index.css";
import { TitleContext } from "@frontend/hooks/title";

export const StatusContext = createContext<{ status: number }>({ status: 200 });

export type RenderFn = (url: string) => { html: string; status: number };

export const render = (url: string) => {
  const statusRef = { status: 200 };
  const titleRef = { title: "Simple React SSR Template" };

  const html = renderToString(
    <TitleContext.Provider
      value={{
        setTitle: (t: string) => {
          titleRef.title = t;
        },
      }}
    >
      <StatusContext.Provider value={statusRef}>
        <StaticRouter location={url}>
          <App onStatusChange={(code) => (statusRef.status = code)} />
        </StaticRouter>
      </StatusContext.Provider>
    </TitleContext.Provider>,
  );

  return {
    html,
    status: statusRef.status,
    head: `<title>${titleRef.title}</title>`,
  };
};
