import React from "react";
import { FrontPage } from "./layout/FrontPage";
import { changeRoutes } from "./change/changeRoutes";

export type RouteConfig = {
  path?: string;
  element: React.ReactNode;
  breadcrumb?: string;
  index?: boolean;
  children?: RouteConfig[];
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
];
