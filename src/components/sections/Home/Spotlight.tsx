"use client";

import Carousel from "@/components/ui/wrapper/Carousel";
import { siteConfig } from "@/config/site";
import useDiscoverFilters from "@/hooks/useDiscoverFilters";
import { getImageUrl, mutateMovieTitle, mutateTvShowTitle } from "@/utils/movies";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { kebabCase } from "string-ts";
import { Movie, TV } from "tmdb-ts/dist/types";
import { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaPlay } from "react-icons/fa6";

const Spotlight = () => {
  const { content } = useDiscoverFilters();
  const movieTrending = siteConfig.queryLists.movies[0];
  const tvTrending = siteConfig.queryLists.tvShows[0];
  const trending = content === "movie" ? movieTrending : tvTrending;
  const { data } = useQuery<{ results: (Movie | TV)[] }>({
    queryKey: [`${kebabCase(trending.name)}-list`],
    queryFn: async () => {
      const result = content === "movie" ? await movieTrending.query() : await tvTrending.query();
      return { results: result.results as (Movie | TV)[] };
    },
  });
  const items = data?.results ?? [];
  const slides = items.slice(0, 5);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides.length ? activeIndex % slides.length : 0;
  const featured = slides[activeSlide];
  const isMovie = content === "movie";
  const titleOf = (item: Movie | TV) =>
    isMovie ? mutateMovieTitle(item as Movie) : mutateTvShowTitle(item as TV);
  const yearOf = (item: Movie | TV) =>
    (isMovie ? (item as Movie).release_date : (item as TV).first_air_date)?.slice(0, 4);
  const detailHref = (id: number) => `/${isMovie ? "movie" : "tv"}/${id}`;
  const shortcuts = siteConfig.navItems.filter((item) =>
    ["/discover", "/sports", "/library", "/stats", "/download"].includes(item.href),
  );

  useEffect(() => {
    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 9000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const previousSlide = () =>
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  const nextSlide = () => setActiveIndex((current) => (current + 1) % slides.length);

  return (
    <>
      <section className="relative isolate flex h-[82vh] max-h-[900px] min-h-[540px] items-end overflow-hidden bg-[#09090b] text-white">
        {slides.map(
          (slide, index) =>
            slide.backdrop_path && (
              <div
                key={slide.id}
                aria-hidden="true"
                className={`absolute inset-0 bg-cover [background-position:center_22%] bg-center transition-opacity duration-1000 ${index === activeSlide ? "opacity-100" : "opacity-0"}`}
                style={{
                  backgroundImage: `url("${getImageUrl(slide.backdrop_path, "backdrop", true)}")`,
                }}
              />
            ),
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-black/25" />

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pt-28 pb-36 sm:px-8 md:pb-44 lg:px-14">
          <div className="max-w-2xl">
            <p className="text-primary mb-4 text-xs font-semibold tracking-[0.22em] uppercase">
              321 movies · trending today
            </p>
            <h1 className="mb-4 text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl md:text-7xl">
              {featured ? titleOf(featured) : "Find your next favorite"}
            </h1>
            <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-white/75">
              {featured && <span>{yearOf(featured)}</span>}
              {featured && <span>·</span>}
              <span>{isMovie ? "Movie" : "Series"}</span>
              {featured && featured.vote_average > 0 && (
                <>
                  <span>·</span>
                  <span>★ {featured.vote_average.toFixed(1)}</span>
                </>
              )}
            </div>
            <p className="mb-6 line-clamp-3 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
              {featured?.overview || "Explore trending movies and series, all in one place."}
            </p>
            <div className="flex flex-wrap gap-3">
              {featured ? (
                <Link
                  href={isMovie ? `${detailHref(featured.id)}/player` : detailHref(featured.id)}
                  className="xmas-snow-button inline-flex h-11 items-center gap-2 rounded-md bg-white px-5 font-semibold text-black transition hover:bg-white/85"
                >
                  <FaPlay aria-hidden="true" className="size-3" />
                  {isMovie ? "Play now" : "View series"}
                </Link>
              ) : (
                <Link
                  href="/discover"
                  className="xmas-snow-button inline-flex h-11 items-center rounded-md bg-white px-5 font-semibold text-black transition hover:bg-white/85"
                >
                  Browse titles
                </Link>
              )}
              {featured && (
                <Link
                  href={detailHref(featured.id)}
                  className="inline-flex h-11 items-center rounded-md bg-white/15 px-5 font-semibold text-white backdrop-blur transition hover:bg-white/25"
                >
                  More info
                </Link>
              )}
            </div>
            {slides.length > 1 && (
              <div className="mt-8 flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous featured title"
                  onClick={previousSlide}
                  className="grid size-9 place-items-center rounded-full border border-white/25 text-white/80 transition hover:bg-white/15 hover:text-white"
                >
                  <FaChevronLeft aria-hidden="true" className="size-3" />
                </button>
                <div className="flex items-center gap-1.5">
                  {slides.map((slide, index) => (
                    <button
                      key={slide.id}
                      type="button"
                      aria-label={`Show featured title ${index + 1}`}
                      aria-pressed={index === activeSlide}
                      onClick={() => setActiveIndex(index)}
                      className={`h-1.5 rounded-full transition-all ${index === activeSlide ? "w-8 bg-white" : "w-1.5 bg-white/45 hover:bg-white/75"}`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  aria-label="Next featured title"
                  onClick={nextSlide}
                  className="grid size-9 place-items-center rounded-full border border-white/25 text-white/80 transition hover:bg-white/15 hover:text-white"
                >
                  <FaChevronRight aria-hidden="true" className="size-3" />
                </button>
                <span className="text-xs text-white/60">
                  {String(activeSlide + 1).padStart(2, "0")} /{" "}
                  {String(slides.length).padStart(2, "0")}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {items.length > 0 && (
        <section className="relative z-10 mx-auto -mt-24 w-full max-w-[1600px] pb-2">
          <div className="mb-3 flex items-end justify-between px-5 sm:px-8 lg:px-14">
            <div>
              <p className="text-foreground/50 mb-1 text-[11px] font-semibold tracking-[0.18em] uppercase">
                Trending now
              </p>
              <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Top 10 Today</h2>
            </div>
            <Link
              href={`/discover?type=todayTrending${isMovie ? "" : "&content=tv"}`}
              className="text-foreground/70 hover:text-foreground text-sm transition"
            >
              View all <span aria-hidden="true">›</span>
            </Link>
          </div>
          <Carousel
            classNames={{ container: "gap-3 px-5 sm:px-8 lg:px-14" }}
            options={{ align: "start", dragFree: true, slidesToScroll: "auto" }}
          >
            {items.slice(0, 10).map((item, index) => {
              const image = getImageUrl(
                item.backdrop_path || item.poster_path,
                item.backdrop_path ? "backdrop" : "poster",
              );

              return (
                <div
                  key={item.id}
                  className="embla__slide flex min-h-fit max-w-fit items-center py-2"
                >
                  <Link
                    href={detailHref(item.id)}
                    aria-label={`${index + 1}. ${titleOf(item)}`}
                    className="group relative block w-[min(78vw,360px)] overflow-hidden rounded-xl border border-white/10 bg-[#171719]"
                  >
                    <div className="relative aspect-video overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105"
                        style={{ backgroundImage: `url("${image}")` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
                      <span className="absolute bottom-1 left-2 text-6xl leading-none font-black text-white drop-shadow-lg">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="absolute right-3 bottom-3 left-24">
                        <p className="truncate text-sm font-semibold text-white">{titleOf(item)}</p>
                        <p className="mt-1 text-xs text-white/70">
                          {yearOf(item)}{" "}
                          {item.vote_average > 0 && `· ★ ${item.vote_average.toFixed(1)}`}
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </Carousel>
        </section>
      )}

      <section className="mx-auto mt-8 w-full max-w-[1600px]">
        <div className="mb-3 px-5 sm:px-8 lg:px-14">
          <p className="text-foreground/50 mb-1 text-[11px] font-semibold tracking-[0.18em] uppercase">
            Browse
          </p>
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Explore 321</h2>
        </div>
        <Carousel
          classNames={{ container: "gap-3 px-5 sm:px-8 lg:px-14" }}
          options={{ align: "start", dragFree: true, slidesToScroll: "auto" }}
        >
          {shortcuts.map((item) => (
            <div key={item.href} className="embla__slide flex min-h-fit max-w-fit py-2">
              <Link
                href={item.href}
                className="group border-foreground/10 bg-secondary-background/60 hover:border-primary/40 hover:bg-secondary-background flex w-[150px] flex-col items-center gap-3 rounded-xl border px-4 py-5 transition sm:w-[190px]"
              >
                <span className="bg-primary/10 text-primary group-hover:bg-primary/20 flex size-14 items-center justify-center rounded-full p-4 transition">
                  {item.icon}
                </span>
                <span className="font-medium">
                  {item.href === "/library" ? "My List" : item.label}
                </span>
              </Link>
            </div>
          ))}
        </Carousel>
      </section>
    </>
  );
};

export default Spotlight;
