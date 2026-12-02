import type { Track } from '../types/track';
import {
  initialPlayerState,
  playerReducer,
  PlayerState,
  selectCurrentTrack,
  selectHasNext,
  selectHasPrevious,
} from './playerReducer';

const createTrack = (id: number): Track => ({
  id,
  title: `Track ${id}`,
  artist: 'Artist',
  album: 'Album',
  artworkUrl: null,
  previewUrl: `https://example.com/${id}.m4a`,
});

const queue = [createTrack(1), createTrack(2), createTrack(3)];

const playAt = (index: number, tracks: Track[] = queue): PlayerState =>
  playerReducer(initialPlayerState, { type: 'play', payload: { source: 'discover', queue: tracks, index } });

describe('playerReducer', () => {
  it('starts playback of the requested track', () => {
    const state = playAt(1);

    expect(selectCurrentTrack(state)).toEqual(queue[1]);
    expect(selectHasPrevious(state)).toBe(true);
    expect(selectHasNext(state)).toBe(true);
  });

  it('ignores out of range indexes', () => {
    expect(playAt(5)).toBe(initialPlayerState);
  });

  it('bumps the play request id when the same track is played again', () => {
    const first = playAt(0);
    const second = playerReducer(first, { type: 'play', payload: { source: 'discover', queue, index: 0 } });

    expect(second.playRequestId).toBeGreaterThan(first.playRequestId);
  });

  it('moves to the next track and stops at the end without wrap', () => {
    const last = playAt(2);

    expect(playerReducer(playAt(0), { type: 'next', payload: { wrap: false } }).currentIndex).toBe(1);
    expect(playerReducer(last, { type: 'next', payload: { wrap: false } })).toBe(last);
  });

  it('wraps to the first track when requested', () => {
    expect(playerReducer(playAt(2), { type: 'next', payload: { wrap: true } }).currentIndex).toBe(0);
  });

  it('moves to the previous track only when one exists', () => {
    const first = playAt(0);

    expect(playerReducer(playAt(2), { type: 'previous' }).currentIndex).toBe(1);
    expect(playerReducer(first, { type: 'previous' })).toBe(first);
  });

  it('clears the current track on stop', () => {
    expect(selectCurrentTrack(playerReducer(playAt(1), { type: 'stop' }))).toBeNull();
  });

  describe('sync', () => {
    const grown = [...queue, createTrack(4)];

    it('extends the queue of the playing source without restarting playback', () => {
      const playing = playAt(2);
      const synced = playerReducer(playing, { type: 'sync', payload: { source: 'discover', queue: grown } });

      expect(synced.queue).toBe(grown);
      expect(selectCurrentTrack(synced)).toEqual(queue[2]);
      expect(selectHasNext(synced)).toBe(true);
      expect(synced.playRequestId).toBe(playing.playRequestId);
    });

    it('ignores queues from another source', () => {
      const playing = playAt(2);

      expect(playerReducer(playing, { type: 'sync', payload: { source: 'search', queue: grown } })).toBe(playing);
    });

    it('keeps the queue when the playing track is not in the new one', () => {
      const playing = playAt(0);
      const unrelated = [createTrack(7), createTrack(8)];

      expect(playerReducer(playing, { type: 'sync', payload: { source: 'discover', queue: unrelated } })).toBe(
        playing,
      );
    });
  });
});
