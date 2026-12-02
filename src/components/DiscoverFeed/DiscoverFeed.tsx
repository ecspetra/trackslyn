import { useDiscoveryTracks } from '../../hooks/useDiscoveryTracks';
import { useInfiniteScroll } from '../../hooks/useInfiniteScroll';
import { StatusMessage } from '../StatusMessage/StatusMessage';
import { TrackList } from '../TrackList/TrackList';
import styles from './DiscoverFeed.module.scss';

export const DiscoverFeed = () => {
  const { tracks, status, hasMore, loadMore } = useDiscoveryTracks();
  const sentinelRef = useInfiniteScroll<HTMLDivElement>(loadMore, { enabled: status === 'success' && hasMore });

  if (status === 'error' && tracks.length === 0) {
    return (
      <StatusMessage className={styles.fullscreen} onAction={loadMore}>
        Something went wrong. Please try again.
      </StatusMessage>
    );
  }

  return (
    <section className={styles.feed} aria-label="Discover tracks" aria-busy={status === 'loading'}>
      <TrackList tracks={tracks} />
      {status === 'loading' && <StatusMessage>Loading…</StatusMessage>}
      {status === 'error' && <StatusMessage onAction={loadMore}>Couldn’t load more tracks.</StatusMessage>}
      <div ref={sentinelRef} aria-hidden="true" />
    </section>
  );
};
