import { createContext, PropsWithChildren, useContext, useMemo, useReducer } from 'react';
import type { QueueSource } from '../types/player';
import type { Track } from '../types/track';
import {
  initialPlayerState,
  playerReducer,
  selectCurrentTrack,
  selectHasNext,
  selectHasPrevious,
} from './playerReducer';

interface PlayerActions {
  play: (source: QueueSource, queue: Track[], index: number) => void;
  syncQueue: (source: QueueSource, queue: Track[]) => void;
  next: (options?: { wrap?: boolean }) => void;
  previous: () => void;
  stop: () => void;
}

interface PlayerContextValue extends PlayerActions {
  currentTrack: Track | null;
  playRequestId: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

export const PlayerProvider = ({ children }: PropsWithChildren) => {
  const [state, dispatch] = useReducer(playerReducer, initialPlayerState);

  const actions = useMemo<PlayerActions>(
    () => ({
      play: (source, queue, index) => dispatch({ type: 'play', payload: { source, queue, index } }),
      syncQueue: (source, queue) => dispatch({ type: 'sync', payload: { source, queue } }),
      next: ({ wrap = false } = {}) => dispatch({ type: 'next', payload: { wrap } }),
      previous: () => dispatch({ type: 'previous' }),
      stop: () => dispatch({ type: 'stop' }),
    }),
    [],
  );

  const value = useMemo<PlayerContextValue>(
    () => ({
      ...actions,
      currentTrack: selectCurrentTrack(state),
      playRequestId: state.playRequestId,
      hasNext: selectHasNext(state),
      hasPrevious: selectHasPrevious(state),
    }),
    [actions, state],
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
};

export const usePlayer = (): PlayerContextValue => {
  const context = useContext(PlayerContext);

  if (!context) {
    throw new Error('usePlayer must be used within PlayerProvider');
  }

  return context;
};
