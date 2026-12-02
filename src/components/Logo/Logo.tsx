import classNames from 'classnames';
import styles from './Logo.module.scss';

interface LogoProps {
  className?: string;
}

export const Logo = ({ className }: LogoProps) => (
  <span className={classNames(styles.logo, className)}>
    <span className={styles.accent}>tracks</span>lyn
  </span>
);
