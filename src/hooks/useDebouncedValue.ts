import { useEffect, useState } from 'react';

export const useDebouncedValue = <T>(value: T, delayMs: number, initialValue: T = value): T => {
  const [debouncedValue, setDebouncedValue] = useState(initialValue);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setDebouncedValue(value), delayMs);

    return () => window.clearTimeout(timeoutId);
  }, [value, delayMs]);

  return debouncedValue;
};
