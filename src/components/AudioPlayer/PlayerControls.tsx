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
    <IconButton label="Restart track" icon={<RestartIcon />} variant="ghost" onClick={onRestart} />
    <IconButton label="Previous track" icon={<PreviousIcon size={16} />} disabled={!hasPrevious} onClick={onPrevious} />
    <IconButton
      label={isPlaying ? 'Pause' : 'Play'}
      icon={isPlaying ? <PauseIcon /> : <PlayIcon size={16} />}
      size="lg"
      onClick={onTogglePlay}
    />
    <IconButton label="Next track" icon={<NextIcon size={16} />} disabled={!hasNext} onClick={onNext} />
    <IconButton
      label={isLooped ? 'Disable repeat' : 'Repeat track'}
      icon={<LoopIcon />}
      variant="ghost"
      isActive={isLooped}
      aria-pressed={isLooped}
      onClick={onToggleLoop}
    />
  </div>
);
