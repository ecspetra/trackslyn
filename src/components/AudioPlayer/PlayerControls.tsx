import { IconButton } from '../IconButton/IconButton';
import { LoopIcon, NextIcon, PauseIcon, PlayIcon, PreviousIcon, RestartIcon } from '../icons/icons';
import styles from './AudioPlayer.module.scss';

interface PlayerControlsProps {
  isPlaying: boolean;
  isLooped: boolean;
  hasNext: boolean;
  hasPrevious: boolean;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onRestart: () => void;
  onToggleLoop: () => void;
}

export const PlayerControls = ({
  isPlaying,
  isLooped,
  hasNext,
  hasPrevious,
  onTogglePlay,
  onNext,
  onPrevious,
  onRestart,
  onToggleLoop,
}: PlayerControlsProps) => (
  <div className={styles.controls}>
    <IconButton className={styles.secondary} label="Restart preview" icon={<RestartIcon />} onClick={onRestart} />
    <IconButton
      className={styles.secondary}
      label="Previous track"
      icon={<PreviousIcon />}
      disabled={!hasPrevious}
      onClick={onPrevious}
    />
    <IconButton
      className={styles.playButton}
      label={isPlaying ? 'Pause' : 'Play'}
      icon={isPlaying ? <PauseIcon /> : <PlayIcon />}
      onClick={onTogglePlay}
    />
    <IconButton label="Next track" icon={<NextIcon />} disabled={!hasNext} onClick={onNext} />
    <IconButton
      className={styles.secondary}
      label="Loop this preview"
      icon={<LoopIcon />}
      aria-pressed={isLooped}
      onClick={onToggleLoop}
    />
  </div>
);
