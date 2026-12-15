"use client";

import Link from "next/link";
import { Saira } from "@/utils/fonts";
import { cn } from "@/utils/helpers";
import { Next } from "@/utils/icons";
import useDiscoverFilters from "@/hooks/useDiscoverFilters";

export interface BrandLogoProps {
  animate?: boolean;
  className?: string;
}

const BrandLogo: React.FC<BrandLogoProps> = ({ animate = false, className }) => {
  const { content } = useDiscoverFilters();

  return (
    <Link href="/" className="group">
      <span
        className={cn(
          "flex items-center bg-linear-to-r from-transparent from-80% via-white to-transparent bg-size-[200%_100%] bg-clip-text bg-position-[40%] text-2xl font-semibold text-foreground/60 md:text-3xl",
          "tracking-widest transition-[letter-spacing] group-hover:tracking-[0.2em]",
          {
            "animate-shine": animate,
            "text-foreground": !animate,
          },
          Saira.className,
          className,
        )}
      >
        321{" "}
        <span className="relative inline-flex">
          <Next
            className={cn("size-full px-[2px] transition-colors", {
              "text-primary": content === "movie",
              "text-warning": content === "tv",
            })}
          />
          <svg className="xmas-hat" viewBox="0 0 80 60" aria-hidden="true">
            <path d="M12 43C15 22 29 7 48 5c10-1 17 4 18 13-9-5-16 0-19 10l-4 14z" fill="#e23b3b" />
            <path d="M48 5c10-1 17 4 18 13-7-4-13-1-17 5 1-8 0-14-1-18" fill="#b8242a" />
            <path d="M9 39c15-5 34-4 50 2l-2 10c-17-5-34-6-50 0z" fill="#f4f6f8" />
            <circle cx="68" cy="19" r="7" fill="#f4f6f8" />
          </svg>
        </span>{" "}
        Movies
      </span>
    </Link>
  );
};

export default BrandLogo;
