export type EmbedPlaybackEvent = "play" | "pause" | "seeked" | "ended" | "timeupdate";

export type EmbedPlaybackData = {
  event: EmbedPlaybackEvent;
  currentTime: number;
  duration: number;
  mediaId: string | number;
  mediaType: "movie" | "tv";
  season?: number;
  episode?: number;
};

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const asNumber = (value: unknown): number | null => {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
};

const parseJson = (value: unknown): unknown => {
  if (typeof value !== "string") return value;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
};

export const parseVidSrcPlayerMessage = (value: unknown): EmbedPlaybackData | null => {
  const message = parseJson(value);
  if (!isObject(message) || message.type !== "PLAYER_EVENT" || !isObject(message.data)) {
    return null;
  }

  const data = message.data;
  const eventByStatus: Record<string, EmbedPlaybackEvent> = {
    playing: "timeupdate",
    paused: "pause",
    seeked: "seeked",
    completed: "ended",
  };
  const event = typeof data.player_status === "string" ? eventByStatus[data.player_status] : null;
  const currentTime = asNumber(data.player_progress);
  const duration = asNumber(data.player_duration);
  if (!event || currentTime === null || duration === null) return null;

  const info = isObject(data.player_info) ? data.player_info : {};
  const candidateId = info.tmdb ?? info.imdb;

  return {
    event,
    currentTime,
    duration,
    mediaId: typeof candidateId === "string" || typeof candidateId === "number" ? candidateId : 0,
    mediaType: info.mediaType === "tv" ? "tv" : "movie",
    season: asNumber(info.season) ?? undefined,
    episode: asNumber(info.episode) ?? undefined,
  };
};

export const parseVumetoPlayerMessage = (value: unknown): EmbedPlaybackData | null => {
  const message = parseJson(value);
  if (
    !isObject(message) ||
    message.type !== "gaia:playback-progress" ||
    !isObject(message.payload)
  ) {
    return null;
  }

  const payload = message.payload;
  if (payload.type !== "movie" && payload.type !== "tv") return null;
  if (typeof payload.id !== "string" && typeof payload.id !== "number") return null;

  const currentTime = asNumber(payload.currentTime);
  const duration = asNumber(payload.duration);
  if (currentTime === null || duration === null) return null;

  return {
    event: payload.completed === true ? "ended" : "timeupdate",
    currentTime,
    duration,
    mediaId: payload.id,
    mediaType: payload.type,
    season: asNumber(payload.season) ?? undefined,
    episode: asNumber(payload.episode) ?? undefined,
  };
};
