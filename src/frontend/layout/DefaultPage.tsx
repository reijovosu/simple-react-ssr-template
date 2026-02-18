import React, { use } from "react";
import { Header } from "./Header";
// Use for nested menu
//import { HeaderNested } from "./HeaderNested";
import { Breadcrumb } from "./Breadcrumb";

export const DefaultPage = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      {/* Use for nested menu */}
      {/*<HeaderNested/>*/}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-4">
          <Breadcrumb />
        </div>
        {children}
      </main>
    </div>
  );
};
