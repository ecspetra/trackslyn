import classNames from 'classnames';
import styles from './Logo.module.scss';

interface LogoProps {
  className?: string;
}

export const Logo = ({ className }: LogoProps) => (
  <span className={classNames(styles.logo, className)}>
    tracks<span className={styles.accent}>lyn</span>
  </span>
);
