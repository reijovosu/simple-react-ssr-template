import { tryCatch } from "@lib/utils/tryCatch";

type Fetcher = () => Promise<any>;

const registry = new Map<string, Fetcher>();

// Components call this to register their data needs
export const registerFetcher = (key: string, fetcher: Fetcher) => {
  registry.set(key, fetcher);
};

export const fetchAll = async (): Promise<Record<string, any>> => {
  console.log("SSR registry:", registry);
  const entries = await Promise.all(
    [...registry.entries()].map(async ([key, fetcher]) => {
      const { result, error } = await tryCatch(fetcher());
      if (error) {
        console.error(`SSR fetch failed for key "${key}":`, error);
        return [key, undefined];
      }
      return [key, result];
    }),
  );
  return Object.fromEntries(entries.filter(([, v]) => v !== undefined));
};

export const clearRegistry = () => registry.clear();
