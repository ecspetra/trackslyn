import type { QueueSource } from '../types/player';
import type { Track } from '../types/track';

export interface PlayerState {
  source: QueueSource | null;
  queue: Track[];
  currentIndex: number;
  playRequestId: number;
}

export type PlayerAction =
  | { type: 'play'; payload: { source: QueueSource; queue: Track[]; index: number } }
  | { type: 'sync'; payload: { source: QueueSource; queue: Track[] } }
  | { type: 'next'; payload: { wrap: boolean } }
  | { type: 'previous' }
  | { type: 'stop' };

export const initialPlayerState: PlayerState = {
  source: null,
  queue: [],
  currentIndex: -1,
  playRequestId: 0,
};

export const selectCurrentTrack = ({ queue, currentIndex }: PlayerState): Track | null =>
  queue[currentIndex] ?? null;

export const selectHasNext = ({ queue, currentIndex }: PlayerState): boolean =>
  currentIndex >= 0 && currentIndex < queue.length - 1;

export const selectHasPrevious = ({ currentIndex }: PlayerState): boolean => currentIndex > 0;

const moveTo = (state: PlayerState, currentIndex: number): PlayerState => ({
  ...state,
  currentIndex,
  playRequestId: state.playRequestId + 1,
});

const syncQueue = (state: PlayerState, source: QueueSource, queue: Track[]): PlayerState => {
  const currentTrack = selectCurrentTrack(state);

  if (source !== state.source || queue === state.queue || !currentTrack) {
    return state;
  }

  const currentIndex = queue.findIndex(({ id }) => id === currentTrack.id);

  return currentIndex === -1 ? state : { ...state, queue, currentIndex };
};

export const playerReducer = (state: PlayerState, action: PlayerAction): PlayerState => {
  switch (action.type) {
    case 'play': {
      const { source, queue, index } = action.payload;

      return index >= 0 && index < queue.length ? moveTo({ ...state, source, queue }, index) : state;
    }
    case 'sync':
      return syncQueue(state, action.payload.source, action.payload.queue);
    case 'next': {
      if (state.currentIndex < 0) {
        return state;
      }

      if (selectHasNext(state)) {
        return moveTo(state, state.currentIndex + 1);
      }

      return action.payload.wrap ? moveTo(state, 0) : state;
    }
    case 'previous':
      return selectHasPrevious(state) ? moveTo(state, state.currentIndex - 1) : state;
    case 'stop':
      return { ...initialPlayerState, playRequestId: state.playRequestId };
    default:
      return state;
  }
};
