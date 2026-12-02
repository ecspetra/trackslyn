import type { CSSProperties, InputHTMLAttributes } from 'react';
import classNames from 'classnames';
import { clamp } from '../../utils/clamp';
import styles from './RangeSlider.module.scss';

interface RangeSliderProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'min' | 'max' | 'onChange' | 'aria-label'> {
  label: string;
  value: number;
  max: number;
  min?: number;
  onValueChange: (value: number) => void;
}

const getFillPercent = (value: number, min: number, max: number): number =>
  max > min ? ((clamp(value, min, max) - min) / (max - min)) * 100 : 0;

export const RangeSlider = ({
  label,
  value,
  min = 0,
  max,
  onValueChange,
  className,
  style,
  ...props
}: RangeSliderProps) => (
  <input
    type="range"
    aria-label={label}
    className={classNames(styles.slider, className)}
    style={{ ...style, '--fill': `${getFillPercent(value, min, max)}%` } as CSSProperties}
    min={min}
    max={max}
    value={value}
    onChange={(event) => onValueChange(Number(event.target.value))}
    {...props}
  />
);
