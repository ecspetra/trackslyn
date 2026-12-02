import { useState } from 'react';
import { useDiscoveryTracks } from '../../hooks/useDiscoveryTracks';
import { useInfiniteScroll } from '../../hooks/useInfiniteScroll';
import { SEARCH_SLOT_ID } from '../Search/searchSlot';
import { StatusMessage } from '../StatusMessage/StatusMessage';
import { TrackList } from '../TrackList/TrackList';
import styles from './DiscoverFeed.module.scss';

const HEADING_ID = 'discover-heading';

export const DiscoverFeed = () => {
  const [scrollContainer, setScrollContainer] = useState<HTMLElement | null>(null);
  const { tracks, status, hasMore, loadMore } = useDiscoveryTracks();
  const hasTracks = tracks.length > 0;
  const isExhausted = status === 'success' && !hasMore;
  const sentinelRef = useInfiniteScroll<HTMLDivElement>(loadMore, {
    enabled: status === 'success' && hasMore && scrollContainer !== null,
    root: scrollContainer,
  });

  return (
    <section
      ref={setScrollContainer}
      className={styles.feed}
      aria-labelledby={HEADING_ID}
      aria-busy={status === 'loading'}
    >
      <div id={SEARCH_SLOT_ID} className={styles.searchSlot} />
      <h2 id={HEADING_ID} className={styles.heading}>
        Discover
        {hasTracks && <span className={styles.count}>{tracks.length}</span>}
      </h2>
      {hasTracks && <TrackList source="discover" tracks={tracks} />}
      {status === 'loading' && (
        <p className={styles.note} role="status">
          Loading tracks…
        </p>
      )}
      {status === 'error' && (
        <StatusMessage className={styles.note} onAction={loadMore}>
          {hasTracks ? 'Couldn’t load more tracks.' : 'Tracks didn’t load. Check your connection and try again.'}
        </StatusMessage>
      )}
      {isExhausted && (
        <p className={styles.note}>{hasTracks ? 'That’s everything for now.' : 'No tracks found. Try searching instead.'}</p>
      )}
      <div ref={sentinelRef} aria-hidden="true" />
    </section>
  );
};
