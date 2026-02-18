import React, { useEffect } from "react";
import { Link } from "react-router";

export const ErrorPage = ({
  onStatusChange,
}: {
  onStatusChange?: (code: number) => void;
}) => {
  onStatusChange?.(404);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
        404
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900">
        Page not found
      </h1>
      <p className="mt-4 text-base text-gray-500">
        Sorry, we couldn't find the page you're looking for.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors"
      >
        Go back home
      </Link>
    </div>
  );
};
