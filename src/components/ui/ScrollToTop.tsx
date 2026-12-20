"use client";

import { FaArrowUp } from "react-icons/fa";
import { useScrollVisibility } from "@/hooks/useScrollVisibility";

export default function ScrollToTop() {
  const isVisible = useScrollVisibility();

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Remonter en haut de la page"
      className="fixed right-8 bottom-8 z-10 hidden rounded-full bg-linear-to-b bg-fade p-3 text-main shadow-lg transition-colors duration-300 hover:text-hover md:block"
    >
      <FaArrowUp aria-hidden className="h-5 w-5" />
    </button>
  );
}
