import type { ButtonHTMLAttributes } from 'react';
import classNames from 'classnames';
import styles from './Button.module.scss';

export type ButtonVariant = 'primary' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export const Button = ({ variant = 'primary', type = 'button', className, ...props }: ButtonProps) => (
  <button type={type} className={classNames(styles.button, styles[variant], className)} {...props} />
);
