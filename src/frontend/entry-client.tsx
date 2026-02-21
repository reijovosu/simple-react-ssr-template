import React from "react";
import { hydrateRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routes } from "./routes";
import "./index.css";

declare global {
  interface Window {
    __STATIC_ROUTER_DATA__?: any;
  }
}

const router = createBrowserRouter(routes, {
  hydrationData: window.__STATIC_ROUTER_DATA__,
});

hydrateRoot(
  document.getElementById("root")!,
  <RouterProvider router={router} />,
);
