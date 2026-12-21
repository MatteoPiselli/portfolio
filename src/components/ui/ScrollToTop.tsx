"use client";

import { FiArrowUp } from "react-icons/fi";
import { useScrollVisibility } from "@/hooks/useScrollVisibility";

export default function ScrollToTop() {
  const isVisible = useScrollVisibility();

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
      aria-label="Remonter en haut de la page"
      className="icon-button fixed right-6 bottom-6 z-10 hidden size-10 animate-fade-in border border-line bg-card md:flex"
    >
      <FiArrowUp aria-hidden size={18} />
    </button>
  );
}
