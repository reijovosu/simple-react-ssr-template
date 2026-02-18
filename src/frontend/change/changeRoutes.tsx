import React from "react";
import { RouteConfig } from "../routes";
import { Change } from "./Change";
import { Random } from "./random/Random";
import { RandomProvider } from "./random/RandomContext";
import { Outlet } from "react-router";

export const changeRoutes: RouteConfig[] = [
  {
    path: "/change",
    breadcrumb: "Change",
    element: <Outlet />,
    displaySubLinks: false,
    children: [
      {
        index: true,
        element: <Change />,
      },
      {
        path: "random",
        element: (
          <RandomProvider>
            <Random />
          </RandomProvider>
        ),
        breadcrumb: "Random",
      },
    ],
  },
];
