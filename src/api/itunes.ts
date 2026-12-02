import type { Track } from '../types/track';
import { getJson } from './http';

const ITUNES_SEARCH_URL = 'https://itunes.apple.com/search';
const ARTWORK_SIZE = 600;
const DEFAULT_LIMIT = 25;

export interface ItunesTrack {
  trackId: number;
  trackName: string;
  artistName: string;
  collectionName?: string;
  artworkUrl100?: string;
  previewUrl?: string;
}

interface ItunesSearchResponse {
  resultCount: number;
  results: ItunesTrack[];
}

interface SearchTracksOptions {
  limit?: number;
  signal?: AbortSignal;
}

const upscaleArtwork = (url?: string): string | null =>
  url ? url.replace(/\d+x\d+bb/, `${ARTWORK_SIZE}x${ARTWORK_SIZE}bb`) : null;

export const mapItunesTrack = (item: ItunesTrack): Track | null => {
  if (!item.previewUrl) {
    return null;
  }

  return {
    id: item.trackId,
    title: item.trackName,
    artist: item.artistName,
    album: item.collectionName ?? '',
    artworkUrl: upscaleArtwork(item.artworkUrl100),
    previewUrl: item.previewUrl,
  };
};

const isTrack = (track: Track | null): track is Track => track !== null;

export const buildSearchUrl = (term: string, limit: number): string => {
  const params = new URLSearchParams({
    term,
    media: 'music',
    entity: 'song',
    limit: String(limit),
  });

  return `${ITUNES_SEARCH_URL}?${params.toString()}`;
};

export const searchTracks = async (
  term: string,
  { limit = DEFAULT_LIMIT, signal }: SearchTracksOptions = {},
): Promise<Track[]> => {
  const { results } = await getJson<ItunesSearchResponse>(buildSearchUrl(term, limit), signal);

  return results.map(mapItunesTrack).filter(isTrack);
};
