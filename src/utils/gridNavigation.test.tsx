import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { handleGridArrowKeys } from './gridNavigation';

const TILE_SIZE = 100;

const placeTile = (tile: HTMLElement, left: number, top: number) => {
  jest.spyOn(tile, 'getBoundingClientRect').mockReturnValue({
    x: left,
    y: top,
    left,
    top,
    width: TILE_SIZE,
    height: TILE_SIZE,
    right: left + TILE_SIZE,
    bottom: top + TILE_SIZE,
    toJSON: () => ({}),
  });
};

beforeAll(() => {
  Element.prototype.scrollIntoView = jest.fn();
});

test('arrow keys move focus to the nearest tile in that direction', () => {
  render(
    <div onKeyDown={handleGridArrowKeys}>
      <button type="button" data-track-tile="">
        First
      </button>
      <button type="button" data-track-tile="" disabled>
        Disabled
      </button>
      <button type="button" data-track-tile="">
        Third
      </button>
      <button type="button" data-track-tile="">
        Below
      </button>
    </div>,
  );
  const [first, disabled, third, below] = screen.getAllByRole('button');
  placeTile(first, 0, 0);
  placeTile(disabled, 120, 0);
  placeTile(third, 240, 0);
  placeTile(below, 0, 140);

  first.focus();
  userEvent.keyboard('{ArrowRight}');
  expect(third).toHaveFocus();

  userEvent.keyboard('{ArrowLeft}');
  expect(first).toHaveFocus();

  userEvent.keyboard('{ArrowDown}');
  expect(below).toHaveFocus();
});
