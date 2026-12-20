"use client";

import { useEffect } from "react";

/** Bloque le défilement de la page tant que le composant est monté. */
export function useLockBodyScroll() {
  useEffect(() => {
    document.body.classList.add("overflow-hidden");
    return () => document.body.classList.remove("overflow-hidden");
  }, []);
}
