import type { ButtonHTMLAttributes } from 'react';
import classNames from 'classnames';
import styles from './Button.module.scss';

export const Button = ({ type = 'button', className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button type={type} className={classNames(styles.button, className)} {...props} />
);
