import Link from "next/link";
import { Metadata } from "next/types";
import { redirect } from "next/navigation";
import { siteConfig } from "@/config/site";
import { siteFeatures } from "@/config/features";
import UnauthorizedNotice from "@/components/ui/notice/Unauthorized";
import { createClient } from "@/utils/supabase/server";
import { summarizeWatchHistory, WatchHistoryEntry } from "@/utils/watchStats";
import { timeAgo } from "@/utils/movies";

export const metadata: Metadata = {
  title: `Watch Stats | ${siteConfig.name}`,
};

const HISTORY_PAGE_SIZE = 1000;

const formatWatchTime = (seconds: number) => {
  const totalMinutes = Math.floor(seconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (!hours) return `${minutes}m`;
  return minutes ? `${hours}h ${minutes}m` : `${hours}h`;
};

const WatchStatsPage = async () => {
  if (!siteFeatures.watchStats) redirect("/");

  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return (
      <UnauthorizedNotice
        title="Sign in to see your watch stats"
        description="Your movies, shows, episodes, and viewing time will show up here."
      />
    );
  }

  const history: WatchHistoryEntry[] = [];
  let loadError = false;

  for (let offset = 0; ; offset += HISTORY_PAGE_SIZE) {
    const { data, error } = await supabase
      .from("histories")
      .select("media_id,type,season,episode,completed,duration,last_position,title,updated_at")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false })
      .range(offset, offset + HISTORY_PAGE_SIZE - 1);

    if (error) {
      loadError = true;
      break;
    }

    history.push(...(data ?? []));
    if ((data?.length ?? 0) < HISTORY_PAGE_SIZE) break;
  }

  if (loadError) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold">Your Watch Stats</h1>
        <p className="text-danger mt-4">
          Couldn&apos;t load your watch history. Please try again later.
        </p>
      </main>
    );
  }

  const stats = summarizeWatchHistory(history);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6">
      <header>
        <h1 className="text-3xl font-bold">Your Watch Stats</h1>
        <p className="text-default-500 mt-2">
          A snapshot of what you&apos;ve watched. Viewing time is estimated from saved playback
          progress.
        </p>
      </header>

      {!history.length ? (
        <section className="border-foreground/10 bg-secondary-background rounded-2xl border p-8 text-center">
          <h2 className="text-xl font-semibold">Your stats will appear here</h2>
          <p className="text-default-500 mt-2">
            Watch a movie or episode to start building your history.
          </p>
          <Link className="text-primary mt-5 inline-block font-semibold" href="/discover">
            Discover something to watch →
          </Link>
        </section>
      ) : (
        <>
          <section
            aria-label="Watch history totals"
            className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5"
          >
            {[
              { label: "Movies", value: stats.movieCount },
              { label: "TV shows", value: stats.showCount },
              { label: "Episodes", value: stats.episodeCount },
              { label: "Completed", value: stats.completedCount },
              { label: "Time tracked", value: formatWatchTime(stats.trackedSeconds) },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="border-foreground/10 bg-secondary-background rounded-2xl border p-5"
              >
                <p className="text-default-500 text-sm">{label}</p>
                <p className="mt-2 text-2xl font-bold">{value}</p>
              </div>
            ))}
          </section>

          <section className="border-foreground/10 bg-secondary-background rounded-2xl border p-5 sm:p-6">
            <h2 className="text-xl font-semibold">Completed in the last six months</h2>
            <div
              role="img"
              aria-label={stats.monthlyActivity
                .map(({ label, count }) => `${label}: ${count} completed`)
                .join(", ")}
              className="mt-6 grid h-44 grid-cols-6 items-end gap-3"
            >
              {stats.monthlyActivity.map(({ key, label, count }) => {
                const maxCount = Math.max(1, ...stats.monthlyActivity.map((month) => month.count));
                const height = count ? Math.max(8, (count / maxCount) * 100) : 0;
                return (
                  <div key={key} className="flex h-full flex-col items-center justify-end gap-2">
                    <span className="text-default-500 text-xs">{count || ""}</span>
                    <div className="bg-foreground/5 flex h-32 w-full items-end rounded-md">
                      <div
                        className="bg-primary w-full rounded-md transition-[height]"
                        style={{ height: `${height}%` }}
                      />
                    </div>
                    <span className="text-default-500 text-xs">{label}</span>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="border-foreground/10 bg-secondary-background rounded-2xl border p-5 sm:p-6">
            <h2 className="text-xl font-semibold">Recent activity</h2>
            <div className="divide-foreground/10 mt-4 divide-y">
              {stats.recent.map((item) => (
                <Link
                  key={`${item.type}-${item.media_id}-${item.season}-${item.episode}`}
                  href={
                    item.type === "movie"
                      ? `/movie/${item.media_id}/player`
                      : `/tv/${item.media_id}/${item.season}/${item.episode}/player`
                  }
                  className="hover:text-primary flex items-center justify-between gap-4 py-4 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium">{item.title}</p>
                    <p className="text-default-500 text-sm">
                      {item.type === "movie"
                        ? "Movie"
                        : `Season ${item.season}, Episode ${item.episode}`}
                      {item.completed ? " · Completed" : " · In progress"}
                    </p>
                  </div>
                  <time className="text-default-500 shrink-0 text-sm" dateTime={item.updated_at}>
                    {timeAgo(item.updated_at)}
                  </time>
                </Link>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
};

export default WatchStatsPage;
