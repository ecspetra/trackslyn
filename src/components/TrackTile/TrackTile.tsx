import { memo } from 'react';
import classNames from 'classnames';
import type { Track } from '../../types/track';
import { DiscIcon, PlayIcon } from '../icons/icons';
import styles from './TrackTile.module.scss';

export type TrackTileVariant = 'wall' | 'rail';

export const TILE_BUTTON_SELECTOR = '[data-track-tile]';

interface TrackTileProps {
  track: Track;
  index: number;
  variant: TrackTileVariant;
  isCurrent: boolean;
  isDimmed: boolean;
  onPlay: (index: number) => void;
}

export const TrackTile = memo(({ track, index, variant, isCurrent, isDimmed, onPlay }: TrackTileProps) => {
  const handleClick = () => {
    if (!isCurrent) {
      onPlay(index);
    }
  };

  return (
    <article
      className={classNames(styles.track, styles[variant], isCurrent && styles.current, isDimmed && styles.dimmed)}
    >
      <button
        type="button"
        className={styles.button}
        onClick={handleClick}
        aria-current={isCurrent || undefined}
        aria-label={
          isCurrent ? `${track.title} by ${track.artist}, now playing` : `Play preview of ${track.title} by ${track.artist}`
        }
        data-track-tile=""
      >
        <span className={styles.art}>
          {track.artworkUrl ? (
            <img className={styles.image} src={track.artworkUrl} alt="" loading="lazy" decoding="async" />
          ) : (
            <span className={classNames(styles.image, styles.imageEmpty)}>
              <DiscIcon />
            </span>
          )}
          <span className={styles.play} aria-hidden="true">
            <PlayIcon />
          </span>
          {isCurrent && <span className={styles.progress} aria-hidden="true" />}
        </span>
      </button>
      <div className={styles.meta}>
        <p className={styles.name} title={track.title}>
          {track.title}
        </p>
        <p className={styles.artist} title={track.artist}>
          {track.artist}
        </p>
        {isCurrent && track.album && (
          <p className={styles.album}>
            <DiscIcon />
            {track.album}
          </p>
        )}
      </div>
    </article>
  );
});

TrackTile.displayName = 'TrackTile';
