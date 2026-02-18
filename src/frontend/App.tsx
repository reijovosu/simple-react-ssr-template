import React from "react";
import { Routes, Route } from "react-router";
import { DefaultPage } from "./layout/DefaultPage";
import { ErrorPage } from "./layout/ErrorPage";
import { routes, RouteConfig } from "./routes";

const renderRoutes = (routes: RouteConfig[], isChild = false) =>
  routes.map(({ path, element, breadcrumb, children, index }) => {
    const wrappedElement = isChild ? (
      element
    ) : (
      <DefaultPage>{element}</DefaultPage>
    );

    if (index) {
      return (
        <Route
          key="index"
          index
          handle={{ breadcrumb }}
          element={wrappedElement}
        />
      );
    }

    return (
      <Route
        key={path}
        path={path}
        handle={{ breadcrumb }}
        element={wrappedElement}
      >
        {children && renderRoutes(children, true)}
      </Route>
    );
  });

export default function App({
  onStatusChange,
}: {
  onStatusChange?: (code: number) => void;
}) {
  return (
    <Routes>
      {renderRoutes(routes)}
      <Route path="*" element={<ErrorPage onStatusChange={onStatusChange} />} />
    </Routes>
  );
}
