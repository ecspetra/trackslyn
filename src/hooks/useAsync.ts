import { useCallback, useEffect, useState } from 'react';
import { isAbortError, toError } from '../api/http';
import type { AsyncStatus } from '../types/async';

export type AsyncRequest<T> = (signal: AbortSignal) => Promise<T>;

interface AsyncState<T> {
  status: AsyncStatus;
  data: T | null;
  error: Error | null;
}

const IDLE_STATE = { status: 'idle', data: null, error: null } as const;

export const useAsync = <T>(request: AsyncRequest<T> | null) => {
  const [state, setState] = useState<AsyncState<T>>(IDLE_STATE);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!request) {
      setState(IDLE_STATE);
      return undefined;
    }

    const controller = new AbortController();

    setState((previous) => ({ ...previous, status: 'loading', error: null }));

    request(controller.signal)
      .then((data) => setState({ status: 'success', data, error: null }))
      .catch((error: unknown) => {
        if (!isAbortError(error)) {
          setState({ status: 'error', data: null, error: toError(error) });
        }
      });

    return () => controller.abort();
  }, [request, attempt]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);

  return { ...state, retry };
};
