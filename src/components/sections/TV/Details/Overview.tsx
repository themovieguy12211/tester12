"use client";

import BookmarkButton from "@/components/ui/button/BookmarkButton";
import ShareButton from "@/components/ui/button/ShareButton";
import Genres from "@/components/ui/other/Genres";
import Rating from "@/components/ui/other/Rating";
import Trailer from "@/components/ui/overlay/Trailer";
import { siteConfig } from "@/config/site";
import { SavedMovieDetails } from "@/types/movie";
import { formatDate } from "@/utils/helpers";
import { getImageUrl, mutateTvShowTitle } from "@/utils/movies";
import { Button, Chip, Image } from "@heroui/react";
import { useDocumentTitle } from "@mantine/hooks";
import { useState } from "react";
import { FaCirclePlay } from "react-icons/fa6";
import { AppendToResponse } from "tmdb-ts/dist/types/options";
import { TvShowDetails } from "tmdb-ts/dist/types/tv-shows";

type TvShowOverviewData = AppendToResponse<TvShowDetails, ("images" | "videos")[], "tvShow">;

export interface TvShowOverviewSectionProps {
  tv: TvShowOverviewData;
  onViewEpisodesClick: () => void;
}

export const TvShowOverviewSection: React.FC<TvShowOverviewSectionProps> = ({
  tv,
  onViewEpisodesClick,
}) => {
  const [expanded, setExpanded] = useState(false);
  const title = mutateTvShowTitle(tv);
  const logo = tv.images.logos.find((image) => image.iso_639_1 === "en") ?? tv.images.logos[0];
  const firstAirYear = tv.first_air_date?.slice(0, 4) || "—";
  const lastAirYear = tv.last_air_date?.slice(0, 4);
  const releaseYears = lastAirYear && lastAirYear !== firstAirYear
    ? `${firstAirYear} – ${lastAirYear}`
    : firstAirYear;
  const language =
    tv.spoken_languages.find((item) => item.iso_639_1 === tv.original_language)?.english_name ??
    tv.original_language.toUpperCase();
  const bookmarkData: SavedMovieDetails = {
    type: "tv",
    adult: "adult" in tv ? (tv.adult as boolean) : false,
    backdrop_path: tv.backdrop_path,
    id: tv.id,
    poster_path: tv.poster_path,
    release_date: tv.first_air_date,
    title,
    vote_average: tv.vote_average,
    saved_date: new Date().toISOString(),
  };

  useDocumentTitle(`${title} | ${siteConfig.name}`);

  return (
    <section
      id="overview"
      className="relative z-10 mx-auto -mt-[22rem] grid w-full max-w-[1500px] grid-cols-1 gap-8 px-4 pb-10 sm:px-7 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12 lg:px-12"
    >
      <div className="flex min-w-0 flex-col items-start">
        <Chip size="sm" variant="flat" color="warning" className="mb-4 font-semibold">
          TV Series
        </Chip>
        {logo ? (
          <>
            <h1 className="sr-only">{title}</h1>
            <Image
              alt={title}
              src={getImageUrl(logo.file_path, "title")}
              classNames={{ wrapper: "mb-5 max-w-full" }}
              className="max-h-32 max-w-[min(500px,85vw)] object-contain object-left drop-shadow-lg md:max-h-40"
            />
          </>
        ) : (
          <h1 className="mb-5 text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
        )}

        <Genres genres={tv.genres} type="tv" />

        <div className="mt-6 flex w-full flex-wrap items-center gap-2">
          <Button
            color="warning"
            variant="shadow"
            className="xmas-snow-button"
            onPress={onViewEpisodesClick}
            startContent={<FaCirclePlay size={20} />}
          >
            Episodes
          </Button>
          <Trailer color="warning" videos={tv.videos.results} />
          <ShareButton id={tv.id} title={title} type="tv" />
          <BookmarkButton data={bookmarkData} />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-foreground/75">
          <Rating rate={tv.vote_average} count={tv.vote_count} />
          <span aria-hidden="true">·</span>
          <span>{releaseYears}</span>
          <span aria-hidden="true">·</span>
          <span>{tv.number_of_seasons} season{tv.number_of_seasons === 1 ? "" : "s"}</span>
          <span aria-hidden="true">·</span>
          <span>{tv.number_of_episodes} episodes</span>
        </div>

        {tv.created_by.length > 0 && (
          <p className="mt-4 text-sm text-foreground/75">
            <span className="font-semibold text-foreground">Created by:</span>{" "}
            {tv.created_by.slice(0, 3).map((person) => person.name).join(", ")}
          </p>
        )}

        <div className="mt-5 max-w-3xl">
          <p className={expanded ? "text-sm leading-6 text-foreground/80" : "line-clamp-4 text-sm leading-6 text-foreground/80"}>
            {tv.overview || "No synopsis is available for this series yet."}
          </p>
          {tv.overview.length > 220 && (
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              className="mt-2 text-sm font-semibold text-warning hover:underline"
            >
              {expanded ? "Show less" : "Read more"}
            </button>
          )}
        </div>
      </div>

      <aside className="self-start rounded-2xl border border-white/10 bg-black/35 p-4 backdrop-blur-md sm:p-5">
        <h2 className="mb-3 text-sm font-semibold tracking-wide text-white/60 uppercase">Details</h2>
        <div className="grid grid-cols-2 gap-2">
          {[
            ["Status", tv.status || "—"],
            ["Language", language],
            ["First aired", tv.first_air_date ? formatDate(tv.first_air_date, "en-US") : "TBA"],
            ["Seasons", String(tv.number_of_seasons)],
            ["Episodes", String(tv.number_of_episodes)],
            ["Type", tv.type || "Series"],
          ].map(([label, value]) => (
            <div key={label} className="min-w-0 rounded-xl border border-white/10 bg-white/5 p-3">
              <span className="block text-[10px] font-semibold tracking-wider text-white/45 uppercase">
                {label}
              </span>
              <span className="mt-1 block truncate text-sm font-medium text-white">{value}</span>
            </div>
          ))}
        </div>
        {tv.networks.length > 0 && (
          <div className="mt-3 rounded-xl border border-warning/30 bg-warning/10 p-4">
            <p className="text-[10px] font-semibold tracking-wider text-white/45 uppercase">
              Network
            </p>
            <p className="mt-1 font-semibold text-white">
              {tv.networks.slice(0, 2).map((network) => network.name).join(", ")}
            </p>
          </div>
        )}
      </aside>
    </section>
  );
};

export default TvShowOverviewSection;
