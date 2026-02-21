import { useRef } from "react";

export function useServerValue<T>(factory: () => T): T {
  const ref = useRef<{ v: T } | null>(null);

  if (!ref.current) {
    ref.current = { v: factory() };
  }

  return ref.current.v;
}
