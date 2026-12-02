import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { SearchResults } from './SearchResults';
import styles from './Search.module.scss';

const SEARCH_DEBOUNCE_MS = 300;

interface SearchPanelProps {
  query: string;
}

export const SearchPanel = ({ query }: SearchPanelProps) => {
  const term = useDebouncedValue(query.trim(), SEARCH_DEBOUNCE_MS, '');

  return (
    <section className={styles.panel} aria-label={`Results for ${query}`}>
      <h2 className={styles.heading}>Results for “{query}”</h2>
      {term === '' ? (
        <p className={styles.loading} role="status">
          Searching…
        </p>
      ) : (
        <SearchResults term={term} />
      )}
    </section>
  );
};
