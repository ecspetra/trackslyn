import { useCallback, useEffect, useRef, useState } from 'react';
import { getRandomDiscoveryTerm } from '../api/discovery';
import { isAbortError, toError } from '../api/http';
import { searchTracks } from '../api/itunes';
import type { AsyncStatus } from '../types/async';
import type { Track } from '../types/track';
import { mergeUniqueById } from '../utils/collections';

const PAGE_SIZE = 25;
const MAX_EMPTY_PAGES_IN_ROW = 3;

export const useDiscoveryTracks = () => {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [status, setStatus] = useState<AsyncStatus>('idle');
  const [error, setError] = useState<Error | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const controllerRef = useRef<AbortController | null>(null);
  const emptyPagesRef = useRef(0);

  const loadMore = useCallback(async () => {
    if (controllerRef.current) {
      return;
    }

    const controller = new AbortController();
    controllerRef.current = controller;
    setStatus('loading');
    setError(null);

    try {
      const page = await searchTracks(getRandomDiscoveryTerm(), { limit: PAGE_SIZE, signal: controller.signal });

      emptyPagesRef.current = page.length ? 0 : emptyPagesRef.current + 1;
      setHasMore(emptyPagesRef.current < MAX_EMPTY_PAGES_IN_ROW);
      setTracks((current) => mergeUniqueById(current, page));
      setStatus('success');
    } catch (caught) {
      if (!isAbortError(caught)) {
        setError(toError(caught));
        setStatus('error');
      }
    } finally {
      if (controllerRef.current === controller) {
        controllerRef.current = null;
      }
    }
  }, []);

  useEffect(() => {
    loadMore();

    return () => {
      controllerRef.current?.abort();
      controllerRef.current = null;
    };
  }, [loadMore]);

  return { tracks, status, error, hasMore, loadMore };
};
