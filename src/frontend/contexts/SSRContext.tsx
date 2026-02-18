import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { registerFetcher } from "@lib/ssrData";
import { useInitialData } from "@frontend/contexts/InitialDataContext";
import { tryCatch } from "@lib/utils/tryCatch";

type Options = {
  key: string;
  url: string;
  prefetch?: boolean;
};

type SSRContext<T> = {
  data: T | undefined;
  loading: boolean;
  error: Error | null;
};

export const SSRContext = <T,>({ key, url, prefetch = true }: Options) => {
  const fetcher = () => fetch(url).then((r) => r.json());

  if (prefetch) {
    registerFetcher(key, fetcher);
  }

  const Context = createContext<SSRContext<T>>({
    data: undefined,
    loading: true,
    error: null,
  });

  const Provider = ({ children }: { children: ReactNode }) => {
    const ssrData = prefetch ? useInitialData<T>(key) : undefined;

    const [data, setData] = useState<T | undefined>(ssrData);
    const [loading, setLoading] = useState(!ssrData);
    const [error, setError] = useState<Error | null>(null);

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      const { result, error } = await tryCatch<T>(fetcher());
      if (error) {
        setError(error);
        setLoading(false);
        return;
      }
      setData(result);
      setLoading(false);
    };

    useEffect(() => {
      loading && fetchData();
    }, [loading]);

    return (
      <Context.Provider value={{ data, loading, error }}>
        {children}
      </Context.Provider>
    );
  };

  const useSSRContext = () => useContext(Context);

  return { Provider, useSSRContext };
};
