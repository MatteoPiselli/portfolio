"use client";

import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "@/hooks/useTheme";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default function ThemeToggle({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).theme;
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const Icon = isDark ? FiMoon : FiSun;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label={t.label}
      title={isDark ? t.toLight : t.toDark}
      className="icon-button"
    >
      <Icon aria-hidden size={18} strokeWidth={1.75} />
    </button>
  );
}
