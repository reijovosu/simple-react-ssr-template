import React, { createContext, useState, useEffect, ReactNode } from "react";
import { SSRContext } from "@frontend/contexts/SSRContext";
import { tryCatch } from "@lib/utils/tryCatch";
import { RandomNumber } from "@types";

const { Provider: SSRProvider, useSSRContext: useRandomSSR } =
  SSRContext<RandomNumber>({
    key: "randomNum",
    url: "http://localhost:3000/api/data",
  });

type RandomContextType = {
  rndNum: number;
  setReload: (value: boolean) => void;
  reload: boolean;
};

const RandomContext = createContext<RandomContextType>({
  rndNum: 0,
  setReload: () => {},
  reload: false,
});

const RandomContextProvider = ({ children }: { children: ReactNode }) => {
  const { data } = useRandomSSR();

  const [rndNum, setRndNum] = useState<number>(data?.number ?? 0);
  const [reload, setReload] = useState<boolean>(!data);

  const fetchNum = async () => {
    const { error, result } = await tryCatch<RandomNumber>(
      fetch("http://localhost:3000/api/data").then((res) => res.json()),
    );
    if (error) {
      console.error("Error fetching random number:", error);
      return;
    }
    setReload(false);
    setRndNum(result.number);
  };

  useEffect(() => {
    reload && fetchNum();
  }, [reload]);

  // sync when SSR data arrives
  useEffect(() => {
    if (data?.number) {
      setRndNum(data.number);
      setReload(false);
    }
  }, [data]);

  return (
    <RandomContext.Provider value={{ rndNum, setReload, reload }}>
      {children}
    </RandomContext.Provider>
  );
};

// Wrap both providers together so consumers only need one
const RandomProvider = ({ children }: { children: ReactNode }) => (
  <SSRProvider>
    <RandomContextProvider>{children}</RandomContextProvider>
  </SSRProvider>
);

export { RandomContext, RandomProvider };
