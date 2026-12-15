"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { isSpecialSeasonEnabled } from "@/utils/settings";

const ChristmasEffects = () => {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.toggle("is-xmas", isSpecialSeasonEnabled());

    return () => document.documentElement.classList.remove("is-xmas");
  }, []);

  if (pathname.includes("/player")) return null;

  return (
    <div className="xmas-snow" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
};

export default ChristmasEffects;
