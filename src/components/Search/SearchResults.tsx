import classNames from 'classnames';
import type { AsyncStatus } from '../../types/async';
import type { Track } from '../../types/track';
import { StatusMessage } from '../StatusMessage/StatusMessage';
import { TrackList } from '../TrackList/TrackList';
import styles from './Search.module.scss';

interface SearchResultsProps {
  id: string;
  status: AsyncStatus;
  tracks: Track[] | null;
  onRetry: () => void;
  className?: string;
}

const renderContent = ({ status, tracks, onRetry }: Omit<SearchResultsProps, 'id' | 'className'>) => {
  if (status === 'error') {
    return <StatusMessage onAction={onRetry}>Search failed.</StatusMessage>;
  }

  if (!tracks) {
    return <StatusMessage>Searching…</StatusMessage>;
  }

  if (tracks.length === 0) {
    return <StatusMessage>No results</StatusMessage>;
  }

  return <TrackList tracks={tracks} variant="compact" />;
};

export const SearchResults = ({ id, className, ...props }: SearchResultsProps) => (
  <div
    id={id}
    className={classNames(className, props.status === 'loading' && styles.resultsLoading)}
    aria-busy={props.status === 'loading'}
  >
    {renderContent(props)}
  </div>
);
