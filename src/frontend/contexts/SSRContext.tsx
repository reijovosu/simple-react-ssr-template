// Simple registry for SSR
const registry = new Map<
  string, // key
  () => Promise<any> // fetcher
>();

export function registerSSRFetcher(key: string, fetcher: () => Promise<any>) {
  registry.set(key, fetcher);
}

export async function fetchAllSSR() {
  const entries = Array.from(registry.entries());
  const results = await Promise.all(
    entries.map(([key, fn]) =>
      fn().then((data) => [key, data] as [string, any]),
    ),
  );
  return Object.fromEntries(results);
}

export function clearSSRRegistry() {
  registry.clear();
}
export function getSSRRegistry() {
  return registry;
}

export function useSSRData(key: string) {
  if (typeof window === "undefined") {
    // During SSR, after fetchAllSSR was run
    //@ts-ignore
    return globalThis.__SSR_DATA__?.[key];
  } else {
    // On client
    //@ts-ignore
    return window.__INITIAL_DATA__?.[key];
  }
}
