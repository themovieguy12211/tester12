"use client";

import { tmdb } from "@/api/tmdb";
import { Params } from "@/types";
import { Spinner } from "@heroui/react";
import { useScrollIntoView } from "@mantine/hooks";
import { useQuery } from "@tanstack/react-query";
import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import dynamic from "next/dynamic";
import { NextPage } from "next";
import { SpacingClasses } from "@/utils/constants";
import SponsorBanner from "@/components/ui/other/SponsorBanner";
const TvShowRelatedSection = dynamic(() => import("@/components/sections/TV/Details/Related"));
const TvShowCastsSection = dynamic(() => import("@/components/sections/TV/Details/Casts"));
const TvShowBackdropSection = dynamic(() => import("@/components/sections/TV/Details/Backdrop"));
const TvShowOverviewSection = dynamic(() => import("@/components/sections/TV/Details/Overview"));
const TvShowsSeasonsSelection = dynamic(() => import("@/components/sections/TV/Details/Seasons"));
const CommunitySection = dynamic(() => import("@/components/sections/Shared/CommunitySection"));
const TrailersSection = dynamic(() => import("@/components/sections/Shared/Trailers"));

const TVShowDetailPage: NextPage<Params<{ id: number }>> = ({ params }) => {
  const { id } = use(params);
  const { scrollIntoView, targetRef } = useScrollIntoView<HTMLDivElement>({
    duration: 500,
  });

  const {
    data: tv,
    isPending,
    error,
  } = useQuery({
    queryFn: () =>
      tmdb.tvShows.details(id, [
        "images",
        "videos",
        "credits",
        "keywords",
        "recommendations",
        "similar",
        "reviews",
        "watch/providers",
      ]),
    queryKey: ["tv-show-detail", id],
  });

  if (isPending) {
    return (
      <div className="mx-auto max-w-5xl">
        <Spinner size="lg" className="absolute-center" color="warning" variant="simple" />
      </div>
    );
  }

  if (error) notFound();

  return (
    <div className={SpacingClasses.reset}>
      <Suspense
        fallback={
          <Spinner size="lg" className="absolute-center" color="warning" variant="simple" />
        }
      >
        <div className="min-h-screen bg-background">
          <div>
            <TvShowBackdropSection tv={tv} />
            <TvShowOverviewSection
              onViewEpisodesClick={() => scrollIntoView({ alignment: "center" })}
              tv={tv}
            />
          </div>
          <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-12 px-4 py-8 sm:px-7 lg:px-12">
            <TvShowsSeasonsSelection ref={targetRef} id={id} seasons={tv.seasons} />
            <TvShowCastsSection casts={tv.credits.cast} />
            <TrailersSection videos={tv.videos.results} />
            <TvShowRelatedSection tv={tv} />
            <CommunitySection mediaId={id} mediaType="tv" color="warning" />
            <SponsorBanner />
          </div>
        </div>
      </Suspense>
    </div>
  );
};

export default TVShowDetailPage;
