import { useCallback, useEffect } from 'react';
import classNames from 'classnames';
import { usePlayer } from '../../player/PlayerContext';
import type { QueueSource } from '../../types/player';
import type { Track } from '../../types/track';
import { handleGridArrowKeys } from '../../utils/gridNavigation';
import { TrackTile, TrackTileVariant } from '../TrackTile/TrackTile';
import styles from './TrackList.module.scss';

interface TrackListProps {
  source: QueueSource;
  tracks: Track[];
  variant?: TrackTileVariant;
  className?: string;
}

export const TrackList = ({ source, tracks, variant = 'wall', className }: TrackListProps) => {
  const { play, syncQueue, currentTrack } = usePlayer();
  const shouldDimOthers = variant === 'wall' && currentTrack !== null;

  useEffect(() => syncQueue(source, tracks), [syncQueue, source, tracks]);

  const handlePlay = useCallback((index: number) => play(source, tracks, index), [play, source, tracks]);

  return (
    <div className={classNames(styles.list, styles[variant], className)} onKeyDown={handleGridArrowKeys}>
      {tracks.map((track, index) => {
        const isCurrent = currentTrack?.id === track.id;

        return (
          <TrackTile
            key={track.id}
            track={track}
            index={index}
            variant={variant}
            isCurrent={isCurrent}
            isDimmed={shouldDimOthers && !isCurrent}
            onPlay={handlePlay}
          />
        );
      })}
    </div>
  );
};
