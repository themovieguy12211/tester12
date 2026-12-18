import type { HistoryDetail } from "@/types/movie";

export type WatchHistoryEntry = Pick<
  HistoryDetail,
  | "media_id"
  | "type"
  | "season"
  | "episode"
  | "completed"
  | "duration"
  | "last_position"
  | "title"
  | "updated_at"
>;

export const summarizeWatchHistory = (history: WatchHistoryEntry[], now = new Date()) => {
  const movies = new Set<number>();
  const shows = new Set<number>();
  const episodes = new Set<string>();
  const completedItems = new Set<string>();
  const monthlyCounts = new Map<string, number>();
  let trackedSeconds = 0;

  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - 5 + index, 1);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    return {
      key,
      label: date.toLocaleString(undefined, { month: "short" }),
      count: 0,
    };
  });
  const monthKeys = new Set(months.map(({ key }) => key));

  for (const item of history) {
    const itemKey =
      item.type === "movie"
        ? `movie:${item.media_id}`
        : `tv:${item.media_id}:${item.season}:${item.episode}`;

    if (item.type === "movie") {
      movies.add(item.media_id);
    } else {
      shows.add(item.media_id);
      episodes.add(itemKey);
    }

    const duration = Math.max(0, item.duration || 0);
    const position = Math.max(0, item.last_position || 0);
    trackedSeconds += item.completed
      ? duration || position
      : Math.min(position, duration || position);

    if (item.completed) completedItems.add(itemKey);

    const updatedAt = new Date(item.updated_at);
    if (!Number.isNaN(updatedAt.getTime())) {
      const monthKey = `${updatedAt.getFullYear()}-${String(updatedAt.getMonth() + 1).padStart(2, "0")}`;
      if (monthKeys.has(monthKey)) {
        monthlyCounts.set(monthKey, (monthlyCounts.get(monthKey) ?? 0) + Number(item.completed));
      }
    }
  }

  return {
    movieCount: movies.size,
    showCount: shows.size,
    episodeCount: episodes.size,
    completedCount: completedItems.size,
    trackedSeconds,
    monthlyActivity: months.map((month) => ({
      ...month,
      count: monthlyCounts.get(month.key) ?? 0,
    })),
    recent: [...history]
      .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
      .slice(0, 8),
  };
};
