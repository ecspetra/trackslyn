import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';
import { IconButton } from '../IconButton/IconButton';
import { CloseIcon, SearchIcon } from '../icons/icons';
import { SearchPanel } from './SearchPanel';
import { SEARCH_SLOT_ID } from './searchSlot';
import styles from './Search.module.scss';

interface SearchProps {
  className?: string;
}

export const Search = ({ className }: SearchProps) => {
  const searchRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  const isOpen = query.trim() !== '';

  useEffect(() => {
    setSlot(document.getElementById(SEARCH_SLOT_ID));
  }, []);

  useEffect(() => {
    if (isOpen && slot) {
      slot.scrollIntoView({ block: 'start' });
    }
  }, [isOpen, slot]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') {
        return;
      }

      const focused = document.activeElement;
      const isFocusInsideSearch = Boolean(
        focused && (searchRef.current?.contains(focused) || slot?.contains(focused)),
      );

      setQuery('');

      if (isFocusInsideSearch) {
        inputRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleEscape);

    return () => document.removeEventListener('keydown', handleEscape);
  }, [slot]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => setQuery(event.target.value);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    inputRef.current?.blur();
  };

  const handleClear = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  return (
    <form ref={searchRef} className={classNames(styles.search, className)} role="search" onSubmit={handleSubmit}>
      <label className={styles.field}>
        <SearchIcon />
        <input
          ref={inputRef}
          className={styles.input}
          type="search"
          enterKeyHint="search"
          autoComplete="off"
          placeholder="Search tracks"
          aria-label="Search tracks"
          value={query}
          onChange={handleChange}
        />
        {query !== '' && (
          <IconButton className={styles.clear} label="Clear search" icon={<CloseIcon />} onClick={handleClear} />
        )}
      </label>
      {isOpen && slot && createPortal(<SearchPanel query={query} />, slot)}
    </form>
  );
};
