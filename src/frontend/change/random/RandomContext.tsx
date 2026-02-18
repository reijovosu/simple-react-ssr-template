import React, { createContext, ReactNode, useState } from "react";
import { registerSSRFetcher, useSSRData } from "@frontend/contexts/SSRContext";

const contextKey = "randomNum";

// Register fetcher synchronously
if (typeof window === "undefined") {
  registerSSRFetcher(contextKey, async () => {
    // Do direct business/data-fetch (not HTTP fetch to self)
    // Replace with your real data logic!
    return { number: Math.floor(Math.random() * 1000) };
  });
}

type RandomContextType = { rndNum: number };
export const RandomContext = createContext<RandomContextType>({ rndNum: 0 });

export const RandomContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const data = useSSRData(contextKey);
  const [rndNum] = useState<number>(data?.number ?? 0);

  return (
    <RandomContext.Provider value={{ rndNum }}>
      {children}
    </RandomContext.Provider>
  );
};
