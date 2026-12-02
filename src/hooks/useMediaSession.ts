import { useEffect } from 'react';
import type { Track } from '../types/track';
import { useLatestRef } from './useLatestRef';

interface MediaSessionHandlers {
  onPlay: () => void;
  onPause: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
}

interface UseMediaSessionOptions extends MediaSessionHandlers {
  track: Track;
  isPlaying: boolean;
}

const CONTROLLED_ACTIONS: MediaSessionAction[] = ['play', 'pause', 'nexttrack', 'previoustrack'];

const isSupported = (): boolean => typeof navigator !== 'undefined' && 'mediaSession' in navigator;

const setActionHandler = (action: MediaSessionAction, handler: MediaSessionActionHandler | null) => {
  try {
    navigator.mediaSession.setActionHandler(action, handler);
  } catch {
    return;
  }
};

const toArtwork = (artworkUrl: string | null): MediaImage[] =>
  artworkUrl ? [{ src: artworkUrl, sizes: '600x600', type: 'image/jpeg' }] : [];

export const useMediaSession = ({ track, isPlaying, onPlay, onPause, onNext, onPrevious }: UseMediaSessionOptions) => {
  const handlersRef = useLatestRef<MediaSessionHandlers>({ onPlay, onPause, onNext, onPrevious });
  const hasNext = Boolean(onNext);
  const hasPrevious = Boolean(onPrevious);

  useEffect(() => {
    if (!isSupported()) {
      return undefined;
    }

    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title,
      artist: track.artist,
      album: track.album,
      artwork: toArtwork(track.artworkUrl),
    });

    return () => {
      navigator.mediaSession.metadata = null;
      navigator.mediaSession.playbackState = 'none';
    };
  }, [track]);

  useEffect(() => {
    if (isSupported()) {
      navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused';
    }
  }, [isPlaying]);

  useEffect(() => {
    if (!isSupported()) {
      return undefined;
    }

    setActionHandler('play', () => handlersRef.current.onPlay());
    setActionHandler('pause', () => handlersRef.current.onPause());
    setActionHandler('nexttrack', hasNext ? () => handlersRef.current.onNext?.() : null);
    setActionHandler('previoustrack', hasPrevious ? () => handlersRef.current.onPrevious?.() : null);

    return () => CONTROLLED_ACTIONS.forEach((action) => setActionHandler(action, null));
  }, [handlersRef, hasNext, hasPrevious]);
};
