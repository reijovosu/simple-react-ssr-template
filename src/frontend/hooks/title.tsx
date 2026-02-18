import React, { createContext, useContext, useEffect } from "react";

type TitleContextType = {
  setTitle: (title: string) => void;
};

export const TitleContext = createContext<TitleContextType>({
  setTitle: () => {},
});

export function useTitle(title: string) {
  const { setTitle } = useContext(TitleContext);

  useEffect(() => {
    setTitle(title);
  }, [title]);
}
