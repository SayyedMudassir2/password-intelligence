import { useEffect, useState } from "react";

/**
 * Custom hook to debounce fast-changing reactive values.
 * Optimized for network API throttling, search inputs, and heavy client computation.
 *
 * @template T The type of the value being debounced.
 * @param value The reactive value to track.
 * @param delay Milliseconds to wait before updating. Defaults to 400ms (sweet spot for network requests).
 * @returns The debounced value.
 */
export function useDebounce<T>(value: T, delay: number = 400): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // UX Micro-Optimization: Instant update if value is emptied (e.g., clearing an input)
    if (typeof value === "string" && value.trim() === "") {
      setDebouncedValue(value);
      return;
    }

    // Set up timer to update state after specified delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup timeout on unmount or when value/delay changes
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
