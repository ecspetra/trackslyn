import type { ButtonHTMLAttributes, ReactNode } from 'react';
import classNames from 'classnames';
import type { ButtonVariant } from '../Button/Button';
import styles from './IconButton.module.scss';

type IconButtonSize = 'sm' | 'md' | 'lg';

interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'> {
  label: string;
  icon: ReactNode;
  variant?: ButtonVariant;
  size?: IconButtonSize;
  isActive?: boolean;
}

export const IconButton = ({
  label,
  icon,
  variant = 'primary',
  size = 'md',
  isActive = false,
  type = 'button',
  className,
  ...props
}: IconButtonProps) => (
  <button
    type={type}
    aria-label={label}
    title={label}
    className={classNames(styles.iconButton, styles[variant], styles[size], isActive && styles.active, className)}
    {...props}
  >
    {icon}
  </button>
);
