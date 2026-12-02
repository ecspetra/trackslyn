import { useTrackSearch } from '../../hooks/useTrackSearch';
import { StatusMessage } from '../StatusMessage/StatusMessage';
import { TrackList } from '../TrackList/TrackList';
import styles from './Search.module.scss';

interface SearchResultsProps {
  term: string;
}

export const SearchResults = ({ term }: SearchResultsProps) => {
  const { status, data, retry } = useTrackSearch(term);

  if (status === 'error') {
    return (
      <StatusMessage className={styles.message} onAction={retry}>
        Search didn’t go through. Check your connection and try again.
      </StatusMessage>
    );
  }

  if (status !== 'success' || !data) {
    return (
      <p className={styles.loading} role="status">
        Loading…
      </p>
    );
  }

  if (data.length === 0) {
    return <p className={styles.message}>Nothing matches that. Try an artist or a shorter title.</p>;
  }

  return <TrackList source="search" tracks={data} variant="rail" />;
};
