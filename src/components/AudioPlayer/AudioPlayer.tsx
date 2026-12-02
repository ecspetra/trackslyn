import { useCallback, useState } from 'react';
import { useAudio } from '../../hooks/useAudio';
import { usePlayer } from '../../player/PlayerContext';
import type { Track } from '../../types/track';
import { formatTime } from '../../utils/formatTime';
import { IconButton } from '../IconButton/IconButton';
import { CloseIcon, MuteIcon, VolumeIcon } from '../icons/icons';
import { RangeSlider } from '../RangeSlider/RangeSlider';
import { TrackMeta } from '../TrackMeta/TrackMeta';
import { PlayerControls } from './PlayerControls';
import styles from './AudioPlayer.module.scss';

interface PlayerBarProps {
  track: Track;
}

const PlayerBar = ({ track }: PlayerBarProps) => {
  const { playRequestId, hasNext, hasPrevious, next, previous, stop } = usePlayer();
  const [isLooped, setIsLooped] = useState(false);

  const handleEnded = useCallback(() => next({ wrap: true }), [next]);
  const toggleLoop = useCallback(() => setIsLooped((value) => !value), []);

  const { isPlaying, currentTime, duration, volume, isMuted, togglePlay, seek, restart, setVolume, toggleMute } =
    useAudio({ src: track.previewUrl, playRequestId, loop: isLooped, onEnded: handleEnded });

  const isSilent = isMuted || volume === 0;

  return (
    <section className={styles.player} aria-label="Audio player">
      <div className={styles.inner}>
        <div className={styles.header}>
          <TrackMeta track={track} size="md" className={styles.meta} />
          <IconButton
            variant="ghost"
            size="sm"
            label="Close player"
            icon={<CloseIcon size={12} />}
            onClick={stop}
          />
        </div>
        <div className={styles.body}>
          <div className={styles.timeline}>
            <span className={styles.time}>{formatTime(currentTime)}</span>
            <RangeSlider
              label="Seek"
              min={0}
              max={duration}
              step={0.1}
              value={currentTime}
              disabled={!duration}
              onValueChange={seek}
            />
            <span className={styles.time}>{formatTime(duration)}</span>
          </div>
          <div className={styles.actions}>
            <PlayerControls
              isPlaying={isPlaying}
              isLooped={isLooped}
              hasNext={hasNext}
              hasPrevious={hasPrevious}
              onTogglePlay={togglePlay}
              onNext={() => next()}
              onPrevious={previous}
              onRestart={restart}
              onToggleLoop={toggleLoop}
            />
            <div className={styles.volume}>
              <IconButton
                variant="ghost"
                label={isSilent ? 'Unmute' : 'Mute'}
                icon={isSilent ? <MuteIcon /> : <VolumeIcon />}
                onClick={toggleMute}
              />
              <RangeSlider
                className={styles.volumeSlider}
                label="Volume"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onValueChange={setVolume}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const AudioPlayer = () => {
  const { currentTrack } = usePlayer();

  return currentTrack ? <PlayerBar track={currentTrack} /> : null;
};
