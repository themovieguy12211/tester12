"use client";

import BookmarkButton from "@/components/ui/button/BookmarkButton";
import ShareButton from "@/components/ui/button/ShareButton";
import Genres from "@/components/ui/other/Genres";
import Rating from "@/components/ui/other/Rating";
import Trailer from "@/components/ui/overlay/Trailer";
import { siteConfig } from "@/config/site";
import { SavedMovieDetails } from "@/types/movie";
import { formatDate } from "@/utils/helpers";
import { getImageUrl, movieDurationString, mutateMovieTitle } from "@/utils/movies";
import { Button, Chip, Image } from "@heroui/react";
import { useDocumentTitle } from "@mantine/hooks";
import Link from "next/link";
import { useState } from "react";
import { FaCirclePlay } from "react-icons/fa6";
import { AppendToResponse } from "tmdb-ts/dist/types/options";
import { MovieDetails } from "tmdb-ts/dist/types/movies";

type MovieOverviewData = AppendToResponse<MovieDetails, ("images" | "videos" | "credits")[], "movie">;

const formatMoney = (amount: number) =>
  amount > 0
    ? new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(amount)
    : "—";

const OverviewSection: React.FC<{ movie: MovieOverviewData }> = ({ movie }) => {
  const [expanded, setExpanded] = useState(false);
  const title = mutateMovieTitle(movie);
  const logo = movie.images.logos.find((image) => image.iso_639_1 === "en") ?? movie.images.logos[0];
  const directors = movie.credits.crew
    .filter((member) => member.job === "Director")
    .slice(0, 2)
    .map((member) => member.name)
    .join(", ");
  const language =
    movie.spoken_languages.find((item) => item.iso_639_1 === movie.original_language)?.english_name ??
    movie.original_language.toUpperCase();
  const releaseDate = movie.release_date ? formatDate(movie.release_date, "en-US") : "TBA";
  const bookmarkData: SavedMovieDetails = {
    type: "movie",
    adult: movie.adult,
    backdrop_path: movie.backdrop_path,
    id: movie.id,
    poster_path: movie.poster_path,
    release_date: movie.release_date,
    title,
    vote_average: movie.vote_average,
    saved_date: new Date().toISOString(),
  };

  useDocumentTitle(`${title} | ${siteConfig.name}`);

  return (
    <section
      id="overview"
      className="relative z-10 mx-auto -mt-[22rem] grid w-full max-w-[1500px] grid-cols-1 gap-8 px-4 pb-10 sm:px-7 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12 lg:px-12"
    >
      <div className="flex min-w-0 flex-col items-start">
        <Chip size="sm" variant="flat" color="primary" className="mb-4 font-semibold">
          Movie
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

        <Genres genres={movie.genres} />

        <div className="mt-6 flex w-full flex-wrap items-center gap-2">
          <Button
            as={Link}
            href={`/movie/${movie.id}/player`}
            color="primary"
            variant="shadow"
            className="xmas-snow-button"
            startContent={<FaCirclePlay size={20} />}
          >
            Play
          </Button>
          <Trailer videos={movie.videos.results} />
          <ShareButton id={movie.id} title={title} />
          <BookmarkButton data={bookmarkData} />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-foreground/75">
          <Rating rate={movie.vote_average} count={movie.vote_count} />
          <span aria-hidden="true">·</span>
          <span>{movie.release_date?.slice(0, 4) || "TBA"}</span>
          <span aria-hidden="true">·</span>
          <span>{movieDurationString(movie.runtime)}</span>
          {movie.adult && <Chip size="sm" color="danger" variant="flat">18+</Chip>}
        </div>

        {directors && (
          <p className="mt-4 text-sm text-foreground/75">
            <span className="font-semibold text-foreground">Director{directors.includes(",") ? "s" : ""}:</span>{" "}
            {directors}
          </p>
        )}

        <div className="mt-5 max-w-3xl">
          <p className={expanded ? "text-sm leading-6 text-foreground/80" : "line-clamp-4 text-sm leading-6 text-foreground/80"}>
            {movie.overview || "No synopsis is available for this title yet."}
          </p>
          {movie.overview.length > 220 && (
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              className="mt-2 text-sm font-semibold text-primary hover:underline"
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
            ["Runtime", movieDurationString(movie.runtime)],
            ["Language", language],
            ["Released", releaseDate],
            ["Status", movie.status || "—"],
            ["Budget", formatMoney(movie.budget)],
            ["Revenue", formatMoney(movie.revenue)],
          ].map(([label, value]) => (
            <div key={label} className="min-w-0 rounded-xl border border-white/10 bg-white/5 p-3">
              <span className="block text-[10px] font-semibold tracking-wider text-white/45 uppercase">
                {label}
              </span>
              <span className="mt-1 block truncate text-sm font-medium text-white">{value}</span>
            </div>
          ))}
        </div>
        {movie.belongs_to_collection && (
          <div className="mt-3 rounded-xl border border-primary/30 bg-primary/10 p-4">
            <p className="text-[10px] font-semibold tracking-wider text-white/45 uppercase">
              Part of
            </p>
            <p className="mt-1 font-semibold text-white">{movie.belongs_to_collection.name}</p>
          </div>
        )}
      </aside>
    </section>
  );
};

export default OverviewSection;
