import React from "react";
import { Change } from "./components/Change";
import { Header } from "./components/Header";
import { Routes, Route } from "react-router";

const NotFound = ({
  onStatusChange,
}: {
  onStatusChange?: (code: number) => void;
}) => {
  // Runs on server during renderToString
  onStatusChange?.(404);
  return <h1>404 - Not Found</h1>;
};

export default function App({
  onStatusChange,
}: {
  onStatusChange?: (code: number) => void;
}) {
  return (
    <>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <h1>Hello from React SSR 🚀</h1>
              <p>Rendered on the server</p>
            </div>
          }
        />
        <Route path="/change" element={<Change />} />
        <Route
          path="*"
          element={<NotFound onStatusChange={onStatusChange} />}
        />
      </Routes>
    </>
  );
}
