"use client";

import { motion } from "framer-motion";
import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "@/hooks/useTheme";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label="Activer le mode sombre"
      className={`relative flex h-10 w-20 items-center rounded-full bg-inverse p-2 transition-all ${
        isDark ? "justify-end" : "justify-start"
      }`}
    >
      {/* Icônes des deux thèmes en fond */}
      <FaSun aria-hidden className="pointer-events-none absolute left-3 opacity-20" />
      <FaMoon aria-hidden className="pointer-events-none absolute right-3 opacity-20" />
      {/* Poignée coulissante avec l'icône du thème courant */}
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 50 }}
        className="z-10 flex h-9 w-9 items-center justify-center rounded-full bg-surface text-main"
      >
        {isDark ? <FaMoon aria-hidden /> : <FaSun aria-hidden />}
      </motion.span>
    </button>
  );
}
