import React from "react";
import { Link, NavLink, useLocation } from "react-router";
import { routes } from "../routes";

export const Header = () => {
  const { pathname } = useLocation();

  const activeParent = routes.find(
    ({ path, children }) => path && children && pathname.startsWith(path),
  );

  const subLinks =
    activeParent?.children?.filter((c) => c.path && c.breadcrumb) ?? [];

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4">
        {/* Top bar */}
        <div className="flex h-16 items-center justify-between">
          <div className="flex justify-start items-center gap-6">
            <Link to="/" className="text-xl font-bold text-gray-900">
              <img src="/images/logo.png" alt="Logo" className="h-12 w-auto" />
            </Link>
            <div>React SSR Template</div>
          </div>
        </div>

        {/* First level nav */}
        <nav className="flex items-center gap-6 mb-3 mt-4">
          {routes
            .filter((r) => r.path && r.breadcrumb)
            .map(({ path, breadcrumb }) => (
              <NavLink
                key={path}
                to={path!}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? "text-gray-900"
                      : "text-gray-500 hover:text-gray-900"
                  }`
                }
              >
                {breadcrumb}
              </NavLink>
            ))}
        </nav>

        {/* Second level nav — only renders when there are sub links */}
        {subLinks.length > 0 && (
          <nav className="flex items-center gap-6 mb-3 border-t border-gray-100 pt-2">
            {subLinks.map((child) => {
              const childPath = child.path!.startsWith("/")
                ? child.path!
                : `${activeParent!.path}/${child.path}`;
              return (
                <NavLink
                  key={childPath}
                  to={childPath}
                  className={({ isActive }) =>
                    `text-xs font-medium transition-colors ${
                      isActive
                        ? "text-gray-900"
                        : "text-gray-500 hover:text-gray-900"
                    }`
                  }
                >
                  {child.breadcrumb}
                </NavLink>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
};
