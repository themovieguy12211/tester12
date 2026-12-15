const BASE = "https://apii.freehandyflix.online";

function titleSimilarity(a, b) {
  a = a.toLowerCase().replace(/[^a-z0-9 ]/g, "").trim();
  b = b.toLowerCase().replace(/[^a-z0-9 ]/g, "").trim();
  if (a === b) return 1;
  if (b.startsWith(a) || a.startsWith(b)) return 0.9 * (Math.min(a.length, b.length) / Math.max(a.length, b.length));
  const aWords = new Set(a.split(" "));
  const bWords = b.split(" ");
  const common = bWords.filter((word) => aWords.has(word)).length;
  return common / Math.max(aWords.size, bWords.length);
}

async function searchMovieBox(query, title, year, subjectType) {
  let response;
  try {
    response = await fetch(`${BASE}/api/search/${encodeURIComponent(query)}`, {
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    return null;
  }

  if (!response.ok) return null;
  const data = await response.json();
  const items = data?.data?.items ?? data?.results ?? (Array.isArray(data) ? data : []);
  if (!items.length) return null;

  for (const pool of [items.filter((item) => item.subjectType === subjectType), items]) {
    if (!pool.length) continue;
    const scored = pool
      .map((item) => ({
        item,
        titleScore: titleSimilarity(title, item.title),
        score: titleSimilarity(title, item.title) + (year && item.releaseDate?.startsWith(year) ? 0.5 : 0),
      }))
      .sort((a, b) => b.score - a.score);
    if (scored[0].titleScore >= 0.7) return scored[0].item.subjectId;
  }

  return null;
}

async function getMovieBoxId(tmdbId, isMovie) {
  try {
    const response = await fetch(`${BASE}/api/info/${tmdbId}`, { signal: AbortSignal.timeout(5000) });
    if (response.ok) {
      const data = await response.json();
      const id = data?.data?.subjectId ?? data?.subjectId;
      if (id) return id;
    }
  } catch {}

  const response = await fetch(
    `https://api.themoviedb.org/3/${isMovie ? "movie" : "tv"}/${tmdbId}?api_key=${process.env.TMDB_API_KEY}&append_to_response=external_ids`,
    { signal: AbortSignal.timeout(5000) },
  );
  if (!response.ok) return null;

  const meta = await response.json();
  const title = meta.title || meta.name;
  if (!title) return null;
  const year = (meta.release_date || meta.first_air_date || "").slice(0, 4);
  const imdbId = meta.imdb_id || meta.external_ids?.imdb_id || null;
  const subjectType = isMovie ? 1 : 2;
  const queries = [title];
  const shortTitle = title.split(/[:\-–]/)[0].trim();
  if (shortTitle && shortTitle !== title && shortTitle.length > 2) queries.push(shortTitle);
  if (imdbId) queries.push(imdbId);

  for (const query of queries) {
    const id = await searchMovieBox(query, title, year, subjectType);
    if (id) return id;
  }
  return null;
}

async function fetchSources(id, season, episode) {
  const query = season ? `?season=${season}&episode=${episode}` : "";
  const response = await fetch(`${BASE}/api/sources/${id}${query}`, {
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) return null;
  const data = await response.json();
  const sources = data?.data?.processedSources;
  return Array.isArray(sources) && sources.length ? sources : null;
}

export async function getDownloads(tmdbId, season, episode) {
  const isMovie = !season;
  const id = await getMovieBoxId(tmdbId, isMovie);
  if (!id) return [];

  const sources = await fetchSources(id, season, episode);
  if (!sources) return [];

  return sources.sort((a, b) => b.quality - a.quality).map((source) => ({
    quality: `${source.quality}p`,
    url: source.proxyUrl || source.directUrl,
    size: source.size ? `${(parseInt(source.size) / 1024 / 1024).toFixed(0)} MB` : null,
    format: source.format || "mp4",
    server: 4,
  }));
}
