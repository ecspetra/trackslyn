import { useCallback } from 'react';
import classNames from 'classnames';
import { usePlayer } from '../../player/PlayerContext';
import type { Track } from '../../types/track';
import { TrackItem, TrackItemVariant } from '../TrackItem/TrackItem';
import styles from './TrackList.module.scss';

interface TrackListProps {
  tracks: Track[];
  variant?: TrackItemVariant;
  className?: string;
}

export const TrackList = ({ tracks, variant = 'card', className }: TrackListProps) => {
  const { play, currentTrack } = usePlayer();

  const handlePlay = useCallback((index: number) => play(tracks, index), [play, tracks]);

  return (
    <ul className={classNames(styles.list, styles[variant], className)}>
      {tracks.map((track, index) => (
        <li key={track.id}>
          <TrackItem
            track={track}
            index={index}
            variant={variant}
            isActive={currentTrack?.id === track.id}
            onPlay={handlePlay}
          />
        </li>
      ))}
    </ul>
  );
};
