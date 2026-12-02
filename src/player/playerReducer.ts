import type { Track } from '../types/track';

export interface PlayerState {
  queue: Track[];
  currentIndex: number;
  playRequestId: number;
}

export type PlayerAction =
  | { type: 'play'; payload: { queue: Track[]; index: number } }
  | { type: 'next'; payload: { wrap: boolean } }
  | { type: 'previous' }
  | { type: 'stop' };

export const initialPlayerState: PlayerState = {
  queue: [],
  currentIndex: -1,
  playRequestId: 0,
};

const moveTo = (state: PlayerState, index: number, queue: Track[] = state.queue): PlayerState => ({
  queue,
  currentIndex: index,
  playRequestId: state.playRequestId + 1,
});

export const playerReducer = (state: PlayerState, action: PlayerAction): PlayerState => {
  switch (action.type) {
    case 'play': {
      const { queue, index } = action.payload;
      return index >= 0 && index < queue.length ? moveTo(state, index, queue) : state;
    }
    case 'next': {
      if (state.currentIndex < 0) {
        return state;
      }

      const nextIndex = state.currentIndex + 1;

      if (nextIndex < state.queue.length) {
        return moveTo(state, nextIndex);
      }

      return action.payload.wrap ? moveTo(state, 0) : state;
    }
    case 'previous':
      return state.currentIndex > 0 ? moveTo(state, state.currentIndex - 1) : state;
    case 'stop':
      return { ...initialPlayerState, playRequestId: state.playRequestId };
    default:
      return state;
  }
};

export const selectCurrentTrack = ({ queue, currentIndex }: PlayerState): Track | null =>
  queue[currentIndex] ?? null;

export const selectHasNext = ({ queue, currentIndex }: PlayerState): boolean =>
  currentIndex >= 0 && currentIndex < queue.length - 1;

export const selectHasPrevious = ({ currentIndex }: PlayerState): boolean => currentIndex > 0;
