import React from "react";
import { FrontPage } from "./layout/FrontPage";
import { changeRoutes } from "./change/changeRoutes";
import { serverTestRoutes } from "./servertest/serverTestRoutes";
import type { RouteObject } from "react-router-dom";

export type RouteConfig = RouteObject & {
  breadcrumb?: string;
  hideFromNav?: boolean;
  displaySubLinks?: boolean;
};

export const routes: RouteConfig[] = [
  {
    path: "/",
    element: <FrontPage />,
    breadcrumb: "Home",
  },
  ...changeRoutes,
  ...serverTestRoutes,
];
