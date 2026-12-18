"use client";

import { getUserHistories } from "@/actions/histories";
import MoviePosterCard from "@/components/sections/Movie/Cards/Poster";
import TvShowPosterCard from "@/components/sections/TV/Cards/Poster";
import SectionTitle from "@/components/ui/other/SectionTitle";
import Carousel from "@/components/ui/wrapper/Carousel";
import useDiscoverFilters from "@/hooks/useDiscoverFilters";
import { combineRecommendations, getDistinctWatchSeeds } from "@/utils/personalizedPicks";
import { tmdb } from "@/api/tmdb";
import { Spinner } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { Movie, TV } from "tmdb-ts/dist/types";

type PersonalizedResults = { items: Movie[] | TV[] } | null;
const MAX_RECOMMENDATION_SEEDS = 5; // shortcut: five recent titles; batch requests if raising this cap.

const PersonalizedPicks: React.FC = () => {
  const { content } = useDiscoverFilters();
  const { data, isPending } = useQuery<PersonalizedResults>({
    queryKey: ["personalized-picks", content],
    queryFn: async () => {
      const history = await getUserHistories(100);
      if (!history.success || !history.data) return null;

      const watched = history.data.filter((media) => media.type === content);
      const seeds = getDistinctWatchSeeds(watched, MAX_RECOMMENDATION_SEEDS);
      if (!seeds.length) return null;

      const watchedIds = new Set(watched.map((media) => media.media_id));
      const recommendationResponses = await Promise.allSettled(
        seeds.map(({ media_id }) =>
          content === "movie"
            ? tmdb.movies.recommendations(media_id)
            : tmdb.tvShows.recommendations(media_id),
        ),
      );
      const recommendationLists = recommendationResponses.flatMap((response) =>
        response.status === "fulfilled" ? [response.value.results] : [],
      );

      return {
        items: combineRecommendations(recommendationLists, watchedIds) as Movie[] | TV[],
      };
    },
  });

  if (isPending) {
    return (
      <section className="min-h-[250px] md:min-h-[300px]">
        <SectionTitle color={content === "movie" ? "primary" : "warning"}>
          {content === "movie" ? "Movies picked for you" : "TV shows picked for you"}
        </SectionTitle>
        <div className="flex h-[200px] items-center justify-center">
          <Spinner size="lg" variant="simple" color={content === "movie" ? "primary" : "warning"} />
        </div>
      </section>
    );
  }

  if (!data?.items.length) return null;

  return (
    <section id="personalized-picks" className="min-h-[250px] md:min-h-[300px]">
      <div className="z-3 flex flex-col gap-2">
        <div>
          <SectionTitle color={content === "movie" ? "primary" : "warning"}>
            {content === "movie" ? "Movies picked for you" : "TV shows picked for you"}
          </SectionTitle>
          <p className="text-default-500 pl-4 text-sm">
            Based on the {content === "movie" ? "movies" : "shows"} you&apos;ve watched
          </p>
        </div>
        <Carousel>
          {data.items.slice(0, 20).map((item) => (
            <div
              key={item.id}
              className="embla__slide flex min-h-fit max-w-fit items-center px-1 py-2"
            >
              {content === "movie" ? (
                <MoviePosterCard movie={item as Movie} />
              ) : (
                <TvShowPosterCard tv={item as TV} />
              )}
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
};

export default PersonalizedPicks;
