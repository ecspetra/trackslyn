import type { KeyboardEvent } from 'react';
import { TILE_BUTTON_SELECTOR } from '../components/TrackTile/TrackTile';

const ARROW_KEYS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];
const MIN_TRAVEL_PX = 1;
const CROSS_AXIS_PENALTY = 3;

const getCenter = (rect: DOMRect) => ({
  x: rect.left + rect.width / 2,
  y: rect.top + rect.height / 2,
});

export const handleGridArrowKeys = (event: KeyboardEvent<HTMLElement>) => {
  if (!ARROW_KEYS.includes(event.key)) {
    return;
  }

  const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>(TILE_BUTTON_SELECTOR));
  const current = buttons.find((button) => button === document.activeElement);

  if (!current) {
    return;
  }

  const isHorizontal = event.key === 'ArrowLeft' || event.key === 'ArrowRight';
  const direction = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1;
  const currentRect = current.getBoundingClientRect();
  const origin = getCenter(currentRect);

  let target: HTMLButtonElement | null = null;
  let targetScore = Infinity;

  for (const button of buttons) {
    if (button === current || button.disabled) {
      continue;
    }

    const rect = button.getBoundingClientRect();
    const center = getCenter(rect);
    const travel = (isHorizontal ? center.x - origin.x : center.y - origin.y) * direction;
    const drift = isHorizontal ? Math.abs(center.y - origin.y) : Math.abs(center.x - origin.x);
    const isOnSameRow = drift <= currentRect.height / 2 + rect.height / 2;

    if (travel <= MIN_TRAVEL_PX || (isHorizontal && !isOnSameRow)) {
      continue;
    }

    const score = travel + drift * CROSS_AXIS_PENALTY;

    if (score < targetScore) {
      target = button;
      targetScore = score;
    }
  }

  if (!target) {
    return;
  }

  event.preventDefault();
  target.focus();
  target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
};
