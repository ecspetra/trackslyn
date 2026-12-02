import { memo } from 'react';
import classNames from 'classnames';
import type { Track } from '../../types/track';
import { IconButton } from '../IconButton/IconButton';
import { PlayIcon } from '../icons/icons';
import { TrackMeta } from '../TrackMeta/TrackMeta';
import styles from './TrackItem.module.scss';

export type TrackItemVariant = 'card' | 'compact';

interface TrackItemProps {
  track: Track;
  index: number;
  variant: TrackItemVariant;
  isActive: boolean;
  onPlay: (index: number) => void;
}

export const TrackItem = memo(({ track, index, variant, isActive, onPlay }: TrackItemProps) => {
  const isCard = variant === 'card';

  return (
    <article className={classNames(styles.item, styles[variant], isActive && styles.active)}>
      {isCard && track.artworkUrl && (
        <img className={styles.backdrop} src={track.artworkUrl} alt="" aria-hidden="true" loading="lazy" />
      )}
      <TrackMeta track={track} size={isCard ? 'lg' : 'sm'} className={styles.meta} />
      <IconButton
        className={styles.play}
        label={`Play ${track.title} by ${track.artist}`}
        icon={<PlayIcon size={isCard ? 16 : 12} />}
        size={isCard ? 'md' : 'sm'}
        aria-current={isActive || undefined}
        onClick={() => onPlay(index)}
      />
    </article>
  );
});

TrackItem.displayName = 'TrackItem';
