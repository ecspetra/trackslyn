import { useCallback, useEffect, useReducer, useRef } from 'react';
import { getRandomDiscoveryTerm } from '../api/discovery';
import { isAbortError } from '../api/http';
import { searchTracks } from '../api/itunes';
import type { AsyncStatus } from '../types/async';
import type { Track } from '../types/track';
import { mergeUniqueById } from '../utils/collections';

const PAGE_SIZE = 25;
const MAX_FRUITLESS_PAGES_IN_ROW = 3;

export interface DiscoveryState {
  tracks: Track[];
  status: AsyncStatus;
  fruitlessPages: number;
}

export type DiscoveryAction = { type: 'request' } | { type: 'success'; payload: Track[] } | { type: 'failure' };

export const initialDiscoveryState: DiscoveryState = {
  tracks: [],
  status: 'idle',
  fruitlessPages: 0,
};

export const discoveryReducer = (state: DiscoveryState, action: DiscoveryAction): DiscoveryState => {
  switch (action.type) {
    case 'request':
      return { ...state, status: 'loading' };
    case 'success': {
      const tracks = mergeUniqueById(state.tracks, action.payload);
      const fruitlessPages = tracks === state.tracks ? state.fruitlessPages + 1 : 0;

      return { tracks, status: 'success', fruitlessPages };
    }
    case 'failure':
      return { ...state, status: 'error' };
    default:
      return state;
  }
};

export const selectHasMore = ({ fruitlessPages }: DiscoveryState): boolean =>
  fruitlessPages < MAX_FRUITLESS_PAGES_IN_ROW;

export const useDiscoveryTracks = () => {
  const [state, dispatch] = useReducer(discoveryReducer, initialDiscoveryState);
  const controllerRef = useRef<AbortController | null>(null);

  const loadMore = useCallback(async () => {
    if (controllerRef.current) {
      return;
    }

    const controller = new AbortController();
    controllerRef.current = controller;
    dispatch({ type: 'request' });

    try {
      const page = await searchTracks(getRandomDiscoveryTerm(), { limit: PAGE_SIZE, signal: controller.signal });
      dispatch({ type: 'success', payload: page });
    } catch (error) {
      if (!isAbortError(error)) {
        dispatch({ type: 'failure' });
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

  return { tracks: state.tracks, status: state.status, hasMore: selectHasMore(state), loadMore };
};
