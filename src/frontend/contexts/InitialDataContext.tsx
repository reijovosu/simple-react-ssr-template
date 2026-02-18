import React, { createContext, useContext, ReactNode } from "react";

type InitialData = Record<string, any>;

const InitialDataContext = createContext<InitialData>({});

export const useInitialData = <T,>(key: string): T | undefined => {
  return useContext(InitialDataContext)[key] as T | undefined;
};

export const InitialDataProvider = ({
  children,
  data,
}: {
  children: ReactNode;
  data: InitialData;
}) => (
  <InitialDataContext.Provider value={data}>
    {children}
  </InitialDataContext.Provider>
);
