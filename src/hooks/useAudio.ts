import { useCallback, useEffect, useRef, useState } from 'react';
import { clamp } from '../utils/clamp';
import { useLatestRef } from './useLatestRef';

export const DEFAULT_VOLUME = 0.3;

interface UseAudioOptions {
  src: string | null;
  playRequestId?: number;
  loop?: boolean;
  initialVolume?: number;
  onEnded?: () => void;
}

type MediaListener = [keyof HTMLMediaElementEventMap, () => void];

const ignorePlaybackError = () => undefined;

export const useAudio = ({
  src,
  playRequestId = 0,
  loop = false,
  initialVolume = DEFAULT_VOLUME,
  onEnded,
}: UseAudioOptions) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const onEndedRef = useLatestRef(onEnded);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(initialVolume);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audioRef.current = audio;

    const listeners: MediaListener[] = [
      ['timeupdate', () => setCurrentTime(audio.currentTime)],
      ['durationchange', () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0)],
      ['play', () => setIsPlaying(true)],
      ['pause', () => setIsPlaying(false)],
      ['error', () => setIsPlaying(false)],
      ['ended', () => onEndedRef.current?.()],
    ];

    listeners.forEach(([event, listener]) => audio.addEventListener(event, listener));

    return () => {
      audio.pause();
      listeners.forEach(([event, listener]) => audio.removeEventListener(event, listener));
      audio.removeAttribute('src');
      audio.load();
      audioRef.current = null;
    };
  }, [onEndedRef]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = isMuted;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.loop = loop;
    }
  }, [loop]);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio || !src) {
      return;
    }

    audio.src = src;
    setCurrentTime(0);
    setDuration(0);
    audio.play().catch(ignorePlaybackError);
  }, [src, playRequestId]);

  const play = useCallback(() => {
    audioRef.current?.play().catch(ignorePlaybackError);
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (audio.paused) {
      audio.play().catch(ignorePlaybackError);
    } else {
      audio.pause();
    }
  }, []);

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;

    if (audio) {
      audio.currentTime = time;
      setCurrentTime(time);
    }
  }, []);

  const restart = useCallback(() => seek(0), [seek]);

  const setVolume = useCallback((nextVolume: number) => {
    const normalized = clamp(nextVolume, 0, 1);
    setVolumeState(normalized);
    setIsMuted(normalized === 0);
  }, []);

  const toggleMute = useCallback(() => {
    if (isMuted || volume === 0) {
      setVolumeState((current) => (current === 0 ? initialVolume : current));
      setIsMuted(false);
    } else {
      setIsMuted(true);
    }
  }, [isMuted, volume, initialVolume]);

  return {
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    play,
    pause,
    togglePlay,
    seek,
    restart,
    setVolume,
    toggleMute,
  };
};
