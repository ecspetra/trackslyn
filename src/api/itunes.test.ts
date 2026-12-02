import { buildSearchUrl, mapItunesTrack } from './itunes';

describe('mapItunesTrack', () => {
  it('maps an iTunes result to a track with upscaled artwork', () => {
    expect(
      mapItunesTrack({
        trackId: 1,
        trackName: 'Song',
        artistName: 'Artist',
        collectionName: 'Album',
        artworkUrl100: 'https://example.com/image/100x100bb.jpg',
        previewUrl: 'https://example.com/preview.m4a',
      }),
    ).toEqual({
      id: 1,
      title: 'Song',
      artist: 'Artist',
      album: 'Album',
      artworkUrl: 'https://example.com/image/300x300bb.jpg',
      previewUrl: 'https://example.com/preview.m4a',
    });
  });

  it('skips results without a preview', () => {
    expect(mapItunesTrack({ trackId: 1, trackName: 'Song', artistName: 'Artist' })).toBeNull();
  });
});

describe('buildSearchUrl', () => {
  it('encodes the search term', () => {
    const url = new URL(buildSearchUrl('rock & roll', 10));

    expect(url.searchParams.get('term')).toBe('rock & roll');
    expect(url.searchParams.get('limit')).toBe('10');
  });
});
