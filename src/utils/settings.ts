import { Settings } from "@/types";

export const DEFAULT_SETTINGS: Settings = {
  theme: "dark",
  disableAnimation: false,
  saveWatchHistory: true,
  showSpecialSeason: false,
};

const SPECIAL_SEASON_STORAGE_KEY = "show-special-season";

export const isSpecialSeasonEnabled = () => {
  if (typeof window === "undefined") return false;

  try {
    const saved = window.localStorage.getItem(SPECIAL_SEASON_STORAGE_KEY);
    if (saved !== null) return saved === "true";
  } catch {}

  const now = new Date();
  return now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() === 1);
};

export const setSpecialSeasonEnabled = (enabled: boolean) => {
  try {
    window.localStorage.setItem(SPECIAL_SEASON_STORAGE_KEY, String(enabled));
  } catch {}

  document.documentElement.classList.toggle("is-xmas", enabled);
};
