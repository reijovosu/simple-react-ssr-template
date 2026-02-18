import React from "react";
import { Link, NavLink, useLocation } from "react-router";
import { routes } from "../routes";

export const HeaderNested = () => {
  const { pathname } = useLocation();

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
        <nav className="flex items-center gap-6 mb-3 mt-4">
          {routes
            .filter((r) => r.path && r.breadcrumb)
            .map(({ path, breadcrumb, children, displaySubLinks }) => {
              const isActive = pathname.startsWith(path!);
              const showChildren = children && (displaySubLinks || isActive);

              return (
                <div key={path} className="flex flex-col gap-1">
                  <NavLink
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
                  {showChildren && (
                    <div className="flex items-center gap-4 pl-2 border-l border-gray-200">
                      {children
                        .filter((c) => c.path && c.breadcrumb)
                        .map((child) => {
                          const childPath = child.path!.startsWith("/")
                            ? child.path!
                            : `${path}/${child.path}`;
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
                    </div>
                  )}
                </div>
              );
            })}
        </nav>
      </div>
    </header>
  );
};
