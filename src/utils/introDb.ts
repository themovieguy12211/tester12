export type IntroDbSegmentType = "intro" | "recap" | "credits" | "preview";

export type IntroDbSegment = {
  type: IntroDbSegmentType;
  start: number;
  end: number | null;
  label: string;
};

type IntroDbTimestamp = { start_ms?: number | null; end_ms?: number | null };

type IntroDbResponse = Partial<Record<IntroDbSegmentType, IntroDbTimestamp[]>>;

const SEGMENT_LABELS: Record<IntroDbSegmentType, string> = {
  intro: "Skip Intro",
  recap: "Skip Recap",
  credits: "Skip Credits",
  preview: "Skip Preview",
};

export const parseIntroDbSegments = (data: IntroDbResponse): IntroDbSegment[] => {
  const segments: IntroDbSegment[] = [];

  for (const type of Object.keys(SEGMENT_LABELS) as IntroDbSegmentType[]) {
    for (const timestamp of data[type] ?? []) {
      if ((type === "intro" || type === "recap") && timestamp.end_ms == null) continue;
      if ((type === "credits" || type === "preview") && timestamp.start_ms == null) continue;

      const start = (timestamp.start_ms ?? 0) / 1000;
      const end = timestamp.end_ms == null ? null : timestamp.end_ms / 1000;
      if (!Number.isFinite(start) || (end !== null && (!Number.isFinite(end) || end <= start))) {
        continue;
      }

      segments.push({ type, start, end, label: SEGMENT_LABELS[type] });
    }
  }

  return segments;
};

export const fetchIntroDbSegments = async ({
  mediaId,
  mediaType,
  season,
  episode,
  durationSeconds,
  signal,
}: {
  mediaId: string | number;
  mediaType: "movie" | "tv";
  season?: number;
  episode?: number;
  durationSeconds?: number;
  signal?: AbortSignal;
}): Promise<IntroDbSegment[]> => {
  const id = Number(mediaId);
  if (!Number.isSafeInteger(id) || id < 1) return [];
  if (mediaType === "tv" && (!Number.isInteger(season) || !Number.isInteger(episode))) return [];

  const params = new URLSearchParams({ tmdb_id: String(id) });
  if (mediaType === "tv") {
    params.set("season", String(season));
    params.set("episode", String(episode));
    params.set("mapping", "default");
  }
  if (
    typeof durationSeconds === "number" &&
    Number.isFinite(durationSeconds) &&
    durationSeconds > 0
  ) {
    params.set("duration_ms", String(Math.round(durationSeconds * 1000)));
  }

  const response = await fetch(`https://api.theintrodb.org/v4/media?${params}`, {
    signal,
    headers: { Accept: "application/json" },
  });
  if (!response.ok) return [];

  return parseIntroDbSegments((await response.json()) as IntroDbResponse);
};
