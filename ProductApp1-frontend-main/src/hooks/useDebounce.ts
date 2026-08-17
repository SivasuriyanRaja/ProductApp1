/**
 * ================================================================
 * HOOK: `useDebounce<T>`
 * ================================================================
 *
 * PURPOSE:
 * Custom React hook for debouncing fast-changing values (e.g. search inputs).
 *
 * PARAMETERS:
 * - `value`: Generic input value to debounce
 * - `delay`: Debounce delay in milliseconds (default: 300ms)
 *
 * RETURNS:
 * - `debouncedValue`: Value updated only after `delay` ms of inactivity
 *
 * HOW IT WORKS:
 * 1. Sets up a timer when `value` or `delay` changes.
 * 2. Updates `debouncedValue` when timer fires.
 * 3. Clears timeout if `value` changes again before delay elapses.
 *
 * USED BY:
 * Filter & search components across features.
 * ================================================================
 */

import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Schedule state update after delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cancel timeout if value changes before timer finishes
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

