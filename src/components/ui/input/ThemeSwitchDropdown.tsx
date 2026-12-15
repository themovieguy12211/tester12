"use client";

import { siteConfig } from "@/config/site";
import { Button, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from "@heroui/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { FaSnowflake } from "react-icons/fa6";
import { isSpecialSeasonEnabled, setSpecialSeasonEnabled } from "@/utils/settings";

const themes = siteConfig.themes;

const ThemeSwitchDropdown = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [christmasEnabled, setChristmasEnabled] = useState(false);
  const themeIcon = themes.find(({ name }) => name === theme)?.icon;

  useEffect(() => {
    setChristmasEnabled(isSpecialSeasonEnabled());
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const color = theme === "dark" ? "primary" : theme === "light" ? "warning" : "default";
  const menuItems = [
    ...themes,
    { name: "christmas-effects", icon: <FaSnowflake aria-hidden="true" /> },
  ];

  return (
    <Dropdown
      showArrow
      classNames={{
        content: "min-w-fit",
      }}
    >
      <DropdownTrigger>
        <Button isIconOnly variant="light" color={color} className="p-2">
          {themeIcon}
        </Button>
      </DropdownTrigger>
      <DropdownMenu disallowEmptySelection selectionMode="single" selectedKeys={[theme ?? ""]}>
        {menuItems.map(({ name, icon }) => {
          const isChristmasToggle = name === "christmas-effects";
          return (
            <DropdownItem
              color={color}
              value={name}
              key={name}
              textValue={isChristmasToggle ? `Christmas effects ${christmasEnabled ? "on" : "off"}` : name}
              onPress={() => {
                if (!isChristmasToggle) {
                  setTheme(name);
                  return;
                }

                const enabled = !christmasEnabled;
                setChristmasEnabled(enabled);
                setSpecialSeasonEnabled(enabled);
              }}
            >
              {isChristmasToggle ? (
                <div className="flex items-center justify-between gap-5 pr-2">
                  <span className="flex items-center gap-2">
                    {icon}
                    Christmas effects
                  </span>
                  <span className="text-xs text-default-500">{christmasEnabled ? "On" : "Off"}</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 pr-2 capitalize">
                  <div className="max-h-[50px]">{icon}</div>
                  <p>{name}</p>
                </div>
              )}
            </DropdownItem>
          );
        })}
      </DropdownMenu>
    </Dropdown>
  );
};

export default ThemeSwitchDropdown;
