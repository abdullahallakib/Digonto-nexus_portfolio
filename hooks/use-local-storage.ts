"use client";
import { useCallback, useEffect, useState } from "react";

/** Sync a piece of state with localStorage, safe for SSR. */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(key);
      if (stored) setValue(JSON.parse(stored));
    } catch {
      // ignore malformed stored value
    }
  }, [key]);

  const update = useCallback(
    (next: T) => {
      setValue(next);
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // storage unavailable — value still updates in memory
      }
    },
    [key]
  );

  return [value, update] as const;
}
