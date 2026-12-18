export const getDistinctWatchSeeds = <T extends { media_id: number }>(
  history: T[],
  limit: number,
) => {
  const seen = new Set<number>();
  const seeds: T[] = [];

  for (const item of history) {
    if (seen.has(item.media_id)) continue;
    seen.add(item.media_id);
    seeds.push(item);
    if (seeds.length === limit) break;
  }

  return seeds;
};

export const combineRecommendations = <
  T extends { id: number; popularity: number; vote_average: number },
>(
  lists: T[][],
  watchedIds: Set<number>,
) => {
  const ranked = new Map<number, { item: T; sources: number }>();

  for (const list of lists) {
    const seenInList = new Set<number>();
    for (const item of list) {
      if (watchedIds.has(item.id)) continue;

      const existing = ranked.get(item.id);
      if (existing) {
        if (!seenInList.has(item.id)) existing.sources += 1;
      } else {
        ranked.set(item.id, { item, sources: 1 });
      }
      seenInList.add(item.id);
    }
  }

  return [...ranked.values()]
    .sort(
      (a, b) =>
        b.sources - a.sources ||
        b.item.vote_average - a.item.vote_average ||
        b.item.popularity - a.item.popularity,
    )
    .map(({ item }) => item);
};
