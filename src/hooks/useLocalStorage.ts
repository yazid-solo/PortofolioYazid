import { useEffect, useState } from "react";

type SetValue<T> = (value: T | ((prev: T) => T)) => void;

/**
 * useLocalStorageState
 * - Menyimpan state ke localStorage
 * - Aman untuk value sederhana (string/number/boolean/object)
 */
export function useLocalStorageState<T>(key: string, initialValue: T): [T, SetValue<T>] {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw == null) return initialValue;
      return JSON.parse(raw) as T;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore
    }
  }, [key, value]);

  return [value, setValue];
}
