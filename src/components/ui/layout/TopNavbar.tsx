"use client";

import { cn } from "@/utils/helpers";
import { siteFeatures } from "@/config/features";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem } from "@heroui/react";
import { useWindowScroll } from "@mantine/hooks";
import Link from "next/link";
import { usePathname } from "next/navigation";
import FullscreenToggleButton from "../button/FullscreenToggleButton";
import IconButton from "../button/IconButton";
import UserProfileButton from "../button/UserProfileButton";
import SearchInput from "../input/SearchInput";
import ThemeSwitchDropdown from "../input/ThemeSwitchDropdown";
import BrandLogo from "../other/BrandLogo";
import { FaDiscord } from "react-icons/fa6";
import RandomButton from "../button/RandomButton";
import { BiSearchAlt2 } from "react-icons/bi";
import { useSearchParams } from "next/navigation";
import useDiscoverFilters from "@/hooks/useDiscoverFilters";
import BackButton from "../button/BackButton";

const TopNavbar = () => {
  const pathName = usePathname();
  const searchParams = useSearchParams();
  const { content } = useDiscoverFilters();
  const [{ y }] = useWindowScroll();
  const opacity = Math.min((y / 1000) * 5, 1);
  const player = pathName.includes("/player");
  const auth = pathName.includes("/auth");
  const admin = pathName.startsWith("/admin");
  const isMovieDetail = /^\/movie\/[^/]+$/.test(pathName);
  const isTvDetail = /^\/tv\/[^/]+$/.test(pathName);
  const desktopNavItems = [
    { label: "Home", href: "/", active: pathName === "/" && !searchParams.has("content") },
    {
      label: "Movies",
      href: "/?content=movie",
      active: pathName === "/" && content === "movie" && searchParams.has("content"),
    },
    {
      label: "TV Shows",
      href: "/?content=tv",
      active: pathName === "/" && content === "tv",
    },
    { label: "Discover", href: "/discover", active: pathName === "/discover" },
    { label: "Sports", href: "/sports", active: pathName === "/sports" },
    { label: "My List", href: "/library", active: pathName === "/library" },
    ...(siteFeatures.watchStats
      ? [{ label: "Stats", href: "/stats", active: pathName === "/stats" }]
      : []),
    { label: "About", href: "/about", active: pathName === "/about" },
  ];

  if (auth || player || admin) return null;
  if (isMovieDetail || isTvDetail) {
    return (
      <div className="fixed top-4 left-4 z-50 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 pr-4 backdrop-blur-md">
        <BackButton href={isTvDetail ? "/?content=tv" : "/?content=movie"} />
        <BrandLogo className="text-xl" />
      </div>
    );
  }

  return (
    <Navbar
      disableScrollHandler
      isBlurred={false}
      position="sticky"
      maxWidth="full"
      classNames={{ wrapper: "px-2 md:px-4" }}
      className={cn(
        "border-foreground/5 bg-background/80 inset-0 z-40 h-min border-b backdrop-blur-xl",
        {
          "bg-background": pathName !== "/",
          "-mb-16 border-transparent bg-transparent": pathName === "/",
        },
      )}
    >
      {pathName !== "/" && (
        <div
          className="border-background bg-background pointer-events-none absolute inset-0 h-full w-full border-b"
          style={{ opacity: opacity }}
        />
      )}
      <NavbarBrand>
        <BrandLogo />
      </NavbarBrand>
      <NavbarContent className="hidden min-w-0 flex-1 xl:flex" justify="center">
        <NavbarItem className="min-w-0">
          <nav aria-label="Primary navigation" className="flex items-center gap-1">
            {desktopNavItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={cn(
                  "rounded-lg px-2.5 py-2 text-sm font-medium whitespace-nowrap transition-colors",
                  item.active
                    ? "bg-foreground/10 text-foreground"
                    : "text-foreground/65 hover:bg-foreground/5 hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </NavbarItem>
      </NavbarContent>
      {!pathName.startsWith("/search") && (
        <NavbarContent className="hidden w-full max-w-lg gap-2 md:flex xl:hidden" justify="center">
          <NavbarItem className="w-full">
            <Link href="/search" className="w-full">
              <SearchInput
                className="pointer-events-none"
                placeholder="Search your favorite movies..."
              />
            </Link>
          </NavbarItem>
        </NavbarContent>
      )}
      <NavbarContent justify="end" className="min-w-0">
        <NavbarItem className="flex gap-1 max-[380px]:gap-0.5">
          <IconButton
            tooltip="Search"
            className="hidden p-2 xl:flex"
            variant="light"
            icon={<BiSearchAlt2 className="size-full" />}
            href="/search"
            aria-label="Search"
          />
          <ThemeSwitchDropdown />
          <RandomButton />
          <IconButton
            tooltip="Discord"
            tooltipProps={{ placement: "left" }}
            className="p-2 max-[380px]:hidden"
            variant="light"
            icon={<FaDiscord className="size-full" />}
            href="https://discord.gg/5CETfHBD7R"
            target="_blank"
            rel="noopener noreferrer"
          />
          <div className="max-[340px]:hidden">
            <FullscreenToggleButton />
          </div>
          <UserProfileButton />
        </NavbarItem>
        {pathName !== "/download" && (
          <NavbarItem className="hidden xl:flex">
            <Link
              href="/download"
              className="xmas-snow-button bg-primary text-primary-foreground rounded-lg px-3 py-2 text-sm font-semibold whitespace-nowrap transition hover:opacity-90"
            >
              Install App
            </Link>
          </NavbarItem>
        )}
      </NavbarContent>
    </Navbar>
  );
};

export default TopNavbar;
