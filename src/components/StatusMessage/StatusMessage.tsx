import type { ReactNode } from 'react';
import classNames from 'classnames';
import { Button } from '../Button/Button';
import styles from './StatusMessage.module.scss';

interface StatusMessageProps {
  children: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const StatusMessage = ({ children, actionLabel = 'Try again', onAction, className }: StatusMessageProps) => (
  <div className={classNames(styles.status, className)} role="status">
    <p className={styles.text}>{children}</p>
    {onAction && <Button onClick={onAction}>{actionLabel}</Button>}
  </div>
);
