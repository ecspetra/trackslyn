import { useMemo } from 'react';
import { searchTracks } from '../api/itunes';
import type { Track } from '../types/track';
import { AsyncRequest, useAsync } from './useAsync';

const SEARCH_RESULTS_LIMIT = 15;

export const useTrackSearch = (term: string) => {
  const request = useMemo<AsyncRequest<Track[]> | null>(
    () => (term ? (signal) => searchTracks(term, { limit: SEARCH_RESULTS_LIMIT, signal }) : null),
    [term],
  );

  return useAsync(request);
};
