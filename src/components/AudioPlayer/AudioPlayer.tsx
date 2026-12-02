import { useCallback, useState } from 'react';
import { useAudio } from '../../hooks/useAudio';
import { useMediaSession } from '../../hooks/useMediaSession';
import { useRootCssVariable } from '../../hooks/useRootCssVariable';
import { usePlayer } from '../../player/PlayerContext';
import type { Track } from '../../types/track';
import { formatTime } from '../../utils/formatTime';
import { IconButton } from '../IconButton/IconButton';
import { CloseIcon, MuteIcon, VolumeIcon } from '../icons/icons';
import { RangeSlider } from '../RangeSlider/RangeSlider';
import { PlayerControls } from './PlayerControls';
import styles from './AudioPlayer.module.scss';

interface PlayerBarProps {
  track: Track;
}

const PlayerBar = ({ track }: PlayerBarProps) => {
  const { playRequestId, hasNext, hasPrevious, next, previous, stop } = usePlayer();
  const [isLooped, setIsLooped] = useState(false);

  const handleEnded = useCallback(() => next({ wrap: true }), [next]);
  const handleNext = useCallback(() => next(), [next]);
  const toggleLoop = useCallback(() => setIsLooped((value) => !value), []);

  const {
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
  } = useAudio({ src: track.previewUrl, playRequestId, loop: isLooped, onEnded: handleEnded });

  const isSilent = isMuted || volume === 0;
  const progress = duration ? Math.min(100, (currentTime * 100) / duration) : 0;

  useRootCssVariable('--preview-progress', `${progress}%`, '0%');
  useMediaSession({
    track,
    isPlaying,
    onPlay: play,
    onPause: pause,
    onNext: hasNext ? handleNext : undefined,
    onPrevious: hasPrevious ? previous : undefined,
  });

  return (
    <section className={styles.player} aria-label="Now playing">
      <div className={styles.info}>
        {track.artworkUrl ? (
          <img className={styles.cover} src={track.artworkUrl} alt="" />
        ) : (
          <span className={styles.cover} />
        )}
        <div className={styles.text}>
          <p className={styles.title}>{track.title}</p>
          <p className={styles.artist}>{track.artist}</p>
        </div>
      </div>
      <PlayerControls
        isPlaying={isPlaying}
        isLooped={isLooped}
        hasNext={hasNext}
        hasPrevious={hasPrevious}
        onTogglePlay={togglePlay}
        onNext={handleNext}
        onPrevious={previous}
        onRestart={restart}
        onToggleLoop={toggleLoop}
      />
      <div className={styles.timeline}>
        <span className={styles.time}>{formatTime(currentTime)}</span>
        <RangeSlider
          label="Preview position"
          min={0}
          max={duration}
          step={0.01}
          value={currentTime}
          disabled={!duration}
          onValueChange={seek}
        />
        <span className={styles.time}>{formatTime(duration)}</span>
      </div>
      <div className={styles.volume}>
        <IconButton
          label={isSilent ? 'Unmute' : 'Mute'}
          icon={isSilent ? <MuteIcon /> : <VolumeIcon />}
          onClick={toggleMute}
        />
        <RangeSlider label="Volume" min={0} max={1} step={0.05} value={isMuted ? 0 : volume} onValueChange={setVolume} />
      </div>
      <IconButton className={styles.close} label="Close player" icon={<CloseIcon />} onClick={stop} />
    </section>
  );
};

export const AudioPlayer = () => {
  const { currentTrack } = usePlayer();

  return currentTrack ? <PlayerBar track={currentTrack} /> : null;
};
