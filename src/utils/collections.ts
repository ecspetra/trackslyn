export const mergeUniqueById = <T extends { id: PropertyKey }>(current: T[], incoming: readonly T[]): T[] => {
  const knownIds = new Set(current.map(({ id }) => id));
  const additions = incoming.filter(({ id }) => {
    if (knownIds.has(id)) {
      return false;
    }

    knownIds.add(id);
    return true;
  });

  return additions.length ? [...current, ...additions] : current;
};
