import { useEffect } from 'react';

export const useRootCssVariable = (name: string, value: string, valueAfterUnmount: string) => {
  useEffect(() => {
    document.documentElement.style.setProperty(name, value);
  }, [name, value]);

  useEffect(
    () => () => {
      document.documentElement.style.setProperty(name, valueAfterUnmount);
    },
    [name, valueAfterUnmount],
  );
};
