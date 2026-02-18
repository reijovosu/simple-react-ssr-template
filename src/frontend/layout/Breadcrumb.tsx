import React from "react";
import { Link, useLocation } from "react-router";
import { routes, RouteConfig } from "../routes";

const findBreadcrumbs = (
  pathname: string,
  routes: RouteConfig[],
  basePath = "",
): { path: string; breadcrumb: string }[] => {
  const crumbs: { path: string; breadcrumb: string }[] = [];

  for (const route of routes) {
    const fullPath = route.path
      ? route.path.startsWith("/")
        ? route.path
        : `${basePath}/${route.path}`
      : basePath;

    if (route.breadcrumb && pathname.startsWith(fullPath) && fullPath !== "/") {
      crumbs.push({ path: fullPath, breadcrumb: route.breadcrumb });
    }

    if (route.children) {
      crumbs.push(...findBreadcrumbs(pathname, route.children, fullPath));
    }
  }

  return crumbs;
};

const findAllBreadcrumbs = (pathname: string, routes: RouteConfig[]) => {
  const crumbs: { path: string; breadcrumb: string }[] = [];

  const root = routes.find((r) => r.path === "/");
  if (root?.breadcrumb) {
    crumbs.push({ path: "/", breadcrumb: root.breadcrumb });
  }

  crumbs.push(...findBreadcrumbs(pathname, routes));

  return crumbs;
};

export const Breadcrumb = () => {
  const { pathname } = useLocation();
  const crumbs = findAllBreadcrumbs(pathname, routes);

  if (crumbs.length === 0) return null;

  return (
    <nav aria-label="breadcrumb">
      <ol className="flex items-center gap-1 text-sm text-gray-500">
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-1">
              {isLast ? (
                <span className="font-medium text-gray-900">
                  {crumb.breadcrumb}
                </span>
              ) : (
                <>
                  <Link
                    to={crumb.path}
                    className="hover:text-gray-900 transition-colors"
                  >
                    {crumb.breadcrumb}
                  </Link>
                  <span className="text-gray-400" aria-hidden>
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
