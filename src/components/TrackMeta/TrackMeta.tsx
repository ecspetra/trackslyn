import classNames from 'classnames';
import type { Track } from '../../types/track';
import { DiscIcon } from '../icons/icons';
import styles from './TrackMeta.module.scss';

export type TrackMetaSize = 'sm' | 'md' | 'lg';

interface TrackMetaProps {
  track: Track;
  size?: TrackMetaSize;
  className?: string;
}

export const TrackMeta = ({ track, size = 'md', className }: TrackMetaProps) => (
  <div className={classNames(styles.meta, styles[size], className)}>
    {track.artworkUrl ? (
      <img className={styles.cover} src={track.artworkUrl} alt="" loading="lazy" decoding="async" />
    ) : (
      <span className={classNames(styles.cover, styles.placeholder)}>
        <DiscIcon />
      </span>
    )}
    <div className={styles.text}>
      <p className={styles.title} title={track.title}>
        {track.title}
      </p>
      <p className={styles.artist} title={track.artist}>
        {track.artist}
      </p>
    </div>
  </div>
);
