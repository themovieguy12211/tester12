"use client";

import { Suspense, use } from "react";
import { Spinner } from "@heroui/spinner";
import { useQuery } from "@tanstack/react-query";
import { tmdb } from "@/api/tmdb";
import { Cast } from "tmdb-ts/dist/types/credits";
import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import { Params } from "@/types";
import { NextPage } from "next";
import { SpacingClasses } from "@/utils/constants";
import SponsorBanner from "@/components/ui/other/SponsorBanner";
const BackdropSection = dynamic(() => import("@/components/sections/Movie/Detail/Backdrop"));
const OverviewSection = dynamic(() => import("@/components/sections/Movie/Detail/Overview"));
const CastsSection = dynamic(() => import("@/components/sections/Movie/Detail/Casts"));
const RelatedSection = dynamic(() => import("@/components/sections/Movie/Detail/Related"));
const CommunitySection = dynamic(() => import("@/components/sections/Shared/CommunitySection"));
const TrailersSection = dynamic(() => import("@/components/sections/Shared/Trailers"));

const MovieDetailPage: NextPage<Params<{ id: number }>> = ({ params }) => {
  const { id } = use(params);

  const {
    data: movie,
    isPending,
    error,
  } = useQuery({
    queryFn: () =>
      tmdb.movies.details(id, [
        "images",
        "videos",
        "credits",
        "keywords",
        "recommendations",
        "similar",
        "reviews",
        "watch/providers",
      ]),
    queryKey: ["movie-detail", id],
  });

  if (isPending) {
    return <Spinner size="lg" className="absolute-center" variant="simple" />;
  }

  if (error) notFound();

  return (
    <div className={SpacingClasses.reset}>
      <Suspense fallback={<Spinner size="lg" className="absolute-center" variant="simple" />}>
        <div className="min-h-screen bg-background">
          <div>
            <BackdropSection movie={movie} />
            <OverviewSection movie={movie} />
          </div>
          <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-12 px-4 py-8 sm:px-7 lg:px-12">
            <CastsSection casts={movie.credits.cast as Cast[]} />
            <TrailersSection videos={movie.videos.results} />
            <RelatedSection movie={movie} />
            <CommunitySection mediaId={id} mediaType="movie" />
            <SponsorBanner />
          </div>
        </div>
      </Suspense>
    </div>
  );
};

export default MovieDetailPage;
