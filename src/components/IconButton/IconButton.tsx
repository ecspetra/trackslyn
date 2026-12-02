import type { ButtonHTMLAttributes, ReactNode } from 'react';
import classNames from 'classnames';
import styles from './IconButton.module.scss';

interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'> {
  label: string;
  icon: ReactNode;
}

export const IconButton = ({ label, icon, type = 'button', className, ...props }: IconButtonProps) => (
  <button type={type} aria-label={label} title={label} className={classNames(styles.iconButton, className)} {...props}>
    {icon}
  </button>
);
