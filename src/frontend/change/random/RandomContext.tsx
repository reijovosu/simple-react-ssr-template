import React, { createContext, useState, ReactNode, useEffect } from "react";
import { tryCatch } from "@lib/utils/tryCatch";
import { RandomNumber } from "@types";

type DataContextType = {
  rndNum: number;
  setReload: (value: boolean) => void;
  reload: boolean;
};

const RandomContext = createContext<DataContextType>({
  rndNum: 0,
  setReload: () => {},
  reload: false,
});
const RandomProvider = ({ children }: { children: ReactNode }) => {
  const [rndNum, setRndNum] = useState<number>(0);
  const [reload, setReload] = useState<boolean>(true);

  const fetchNum = async () => {
    const { error, result: data } = await tryCatch<RandomNumber>(
      fetch("http://localhost:3000/api/data").then((res) => res.json()),
    );
    if (error) {
      console.error("Error fetching random number:", error);
      return;
    }
    setReload(false);
    setRndNum(data.number);
  };

  useEffect(() => {
    reload && fetchNum();
  }, [reload]);

  return (
    <RandomContext.Provider value={{ rndNum, setReload, reload }}>
      {children}
    </RandomContext.Provider>
  );
};
export { RandomContext, RandomProvider };
