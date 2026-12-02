import { mergeUniqueById } from './collections';

describe('mergeUniqueById', () => {
  it('appends only unseen items', () => {
    expect(mergeUniqueById([{ id: 1 }], [{ id: 1 }, { id: 2 }, { id: 2 }])).toEqual([{ id: 1 }, { id: 2 }]);
  });

  it('returns the same array when nothing new arrives', () => {
    const current = [{ id: 1 }];

    expect(mergeUniqueById(current, [{ id: 1 }])).toBe(current);
  });
});
