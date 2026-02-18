import React from "react";
import { hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import "./index.css";
import { TitleContext } from "@frontend/hooks/title";

hydrateRoot(
  document.getElementById("root")!,
  <TitleContext.Provider
    value={{
      setTitle: (t: string) => {
        document.title = t;
      },
    }}
  >
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </TitleContext.Provider>,
);
