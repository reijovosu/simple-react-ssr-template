import React from "react";
import { RouteConfig } from "../routes";
import { ServerTest } from "./ServerTest";
import type { LoaderFunctionArgs } from "react-router-dom";

export const serverTestRoutes: RouteConfig[] = [
  {
    path: "/servertest",
    breadcrumb: "Server Test",
    element: <ServerTest />,
    loader: async ({ request }: LoaderFunctionArgs) => {
      const url = new URL(request.url);

      const response = await fetch(`${url.origin}/api/data`);
      const data = await response.json();

      return { data };
    },
  },
];
