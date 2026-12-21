"use client";

import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "@/hooks/useTheme";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const Icon = isDark ? FiMoon : FiSun;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label="Activer le mode sombre"
      title={isDark ? "Passer en thème clair" : "Passer en thème sombre"}
      className="icon-button"
    >
      <Icon aria-hidden size={18} strokeWidth={1.75} />
    </button>
  );
}
