import React, { createContext } from "react";
import { renderToString, renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";
import "./index.css";
import { TitleContext } from "@frontend/hooks/title";
import { InitialDataProvider } from "@frontend/contexts/InitialDataContext";
import { fetchAll, clearRegistry } from "@lib/ssrData";
import {
  clearSSRRegistry,
  fetchAllSSR,
} from "@frontend/contexts/SSRContext.js";

export const StatusContext = createContext<{ status: number }>({ status: 200 });
export type RenderFn = (url: string) => Promise<{
  html: string;
  status: number;
  head: string;
  initialData: Record<string, any>;
}>;

export const render: RenderFn = async (url: string) => {
  const statusRef = { status: 200 };
  const titleRef = { title: "Simple React SSR Template" };

  // 1. Dry render to trigger all registerFetcher() calls
  clearRegistry();
  renderToStaticMarkup(
    <StaticRouter location={url}>
      <App onStatusChange={() => {}} />
    </StaticRouter>,
  );

  // 2. Fetch all registered data in parallel
  const initialData = await fetchAllSSR();
  //@ts-ignore
  globalThis.__SSR_DATA__ = initialData;
  console.log("SSR initialData:", initialData); // Should contain { randomNum: ... }

  // 3. Real render with SSR data hydrated
  const html = renderToString(
    <InitialDataProvider data={initialData}>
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
      </TitleContext.Provider>
    </InitialDataProvider>,
  );

  return {
    html,
    status: statusRef.status,
    head: `<title>${titleRef.title}</title>`,
    initialData,
  };
};
