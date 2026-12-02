import { Logo } from '../Logo/Logo';
import { Search } from '../Search/Search';
import styles from './Header.module.scss';

export const Header = () => (
  <header className={styles.header}>
    <div className={styles.inner}>
      <h1 className={styles.brand}>
        <Logo />
      </h1>
      <Search className={styles.search} />
    </div>
  </header>
);
