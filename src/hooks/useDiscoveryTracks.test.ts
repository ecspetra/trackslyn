import type { Track } from '../types/track';
import { discoveryReducer, initialDiscoveryState, selectHasMore } from './useDiscoveryTracks';

const createTrack = (id: number): Track => ({
  id,
  title: `Track ${id}`,
  artist: 'Artist',
  album: '',
  artworkUrl: null,
  previewUrl: `https://example.com/${id}.m4a`,
});

describe('discoveryReducer', () => {
  it('appends unseen tracks and resets the fruitless page streak', () => {
    const state = discoveryReducer(
      { ...initialDiscoveryState, fruitlessPages: 2 },
      { type: 'success', payload: [createTrack(1), createTrack(2)] },
    );

    expect(state.tracks).toHaveLength(2);
    expect(state.fruitlessPages).toBe(0);
    expect(state.status).toBe('success');
  });

  it('stops paging after several pages without new tracks', () => {
    const page = [createTrack(1)];
    let state = discoveryReducer(initialDiscoveryState, { type: 'success', payload: page });

    for (let attempt = 0; attempt < 3; attempt += 1) {
      expect(selectHasMore(state)).toBe(true);
      state = discoveryReducer(state, { type: 'success', payload: page });
    }

    expect(selectHasMore(state)).toBe(false);
  });

  it('keeps loaded tracks when a request fails', () => {
    const loaded = discoveryReducer(initialDiscoveryState, { type: 'success', payload: [createTrack(1)] });
    const failed = discoveryReducer(loaded, { type: 'failure' });

    expect(failed.status).toBe('error');
    expect(failed.tracks).toBe(loaded.tracks);
  });
});
