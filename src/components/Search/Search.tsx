import { ChangeEvent, KeyboardEvent, useCallback, useRef, useState } from 'react';
import classNames from 'classnames';
import { useClickOutside } from '../../hooks/useClickOutside';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { useTrackSearch } from '../../hooks/useTrackSearch';
import { IconButton } from '../IconButton/IconButton';
import { CloseIcon } from '../icons/icons';
import { SearchResults } from './SearchResults';
import styles from './Search.module.scss';

const SEARCH_DEBOUNCE_MS = 350;
const RESULTS_ID = 'search-results';

interface SearchProps {
  className?: string;
}

export const Search = ({ className }: SearchProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const trimmedQuery = query.trim();
  const term = useDebouncedValue(trimmedQuery, SEARCH_DEBOUNCE_MS);
  const { status, data, retry } = useTrackSearch(term);
  const isOpen = trimmedQuery !== '' && term !== '';

  const clear = useCallback(() => setQuery(''), []);

  useClickOutside(containerRef, clear, query !== '');

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => setQuery(event.target.value);

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      clear();
    }
  };

  return (
    <div ref={containerRef} className={classNames(styles.search, className)} role="search">
      <input
        className={styles.input}
        type="text"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        placeholder="Search tracks…"
        role="combobox"
        aria-label="Search tracks"
        aria-autocomplete="list"
        aria-expanded={isOpen}
        aria-controls={RESULTS_ID}
        value={query}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
      {query && (
        <IconButton
          className={styles.clear}
          variant="ghost"
          size="sm"
          label="Clear search"
          icon={<CloseIcon size={12} />}
          onClick={clear}
        />
      )}
      {isOpen && (
        <SearchResults id={RESULTS_ID} className={styles.results} status={status} tracks={data} onRetry={retry} />
      )}
    </div>
  );
};
