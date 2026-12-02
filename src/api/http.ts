export class HttpError extends Error {
  constructor(public readonly status: number) {
    super(`Request failed with status ${status}`);
    this.name = 'HttpError';
  }
}

export const isAbortError = (error: unknown): boolean =>
  error instanceof DOMException && error.name === 'AbortError';

export const toError = (error: unknown): Error =>
  error instanceof Error ? error : new Error(String(error));

export const getJson = async <T>(url: string, signal?: AbortSignal): Promise<T> => {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new HttpError(response.status);
  }

  return response.json() as Promise<T>;
};
