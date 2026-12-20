"use client";

import { useEffect, useState } from "react";

/** Indique si la page a défilé au-delà de `threshold` pixels. */
export function useScrollVisibility(threshold = 300) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const update = () => setIsVisible(window.scrollY > threshold);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [threshold]);

  return isVisible;
}
