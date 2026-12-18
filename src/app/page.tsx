import { NextPage } from "next";
import dynamic from "next/dynamic";
import { SpacingClasses } from "@/utils/constants";
import SponsorBanner from "@/components/ui/other/SponsorBanner";
const ContinueWatching = dynamic(() => import("@/components/sections/Home/ContinueWatching"));
const PersonalizedPicks = dynamic(() => import("@/components/sections/Home/PersonalizedPicks"));
const HomePageList = dynamic(() => import("@/components/sections/Home/List"));
const AppDownload = dynamic(() => import("@/components/sections/Home/AppDownload"));
const Spotlight = dynamic(() => import("@/components/sections/Home/Spotlight"));

const HomePage: NextPage = () => {
  return (
    <div className={SpacingClasses.reset}>
      <Spotlight />
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-10 px-3 py-8 sm:px-5">
        <ContinueWatching />
        <PersonalizedPicks />
        <HomePageList />
        <div className="flex flex-col gap-4">
          <AppDownload />
          <SponsorBanner />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
