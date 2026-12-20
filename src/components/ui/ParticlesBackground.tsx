"use client";

import { useMemo } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import type { Engine, ISourceOptions } from "@tsparticles/engine";
import { useTheme } from "@/hooks/useTheme";

// Chargé à la demande : le bundle « slim » reste hors du JavaScript initial de la page.
// Fonction de module, donc stable comme l'exige ParticlesProvider.
async function loadEngine(engine: Engine) {
  const { loadSlim } = await import("@tsparticles/slim");
  await loadSlim(engine);
}

export default function ParticlesBackground() {
  const { theme } = useTheme();

  const options = useMemo<ISourceOptions>(() => {
    // Lit l'accent du thème actif (globals.css) : une seule source de vérité pour la couleur.
    // `theme` est une dépendance car data-theme est déjà posé quand il change.
    const accent =
      typeof document === "undefined"
        ? undefined
        : getComputedStyle(document.documentElement).getPropertyValue("--color-accent").trim();

    return {
      fpsLimit: 60,
      detectRetina: true,
      particles: {
        // v4 : la couleur se règle dans `paint` (`particles.color` est ignoré sans erreur de type)
        paint: { color: { value: accent } },
        move: {
          enable: true,
          speed: 0.5,
          outModes: { default: "bounce" },
        },
        number: { value: 50, density: { enable: true } },
        opacity: { value: 0.5 },
        shape: { type: "circle" },
        size: { value: { min: 1, max: 2 } },
      },
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- recalcul voulu au changement de thème
  }, [theme]);

  return (
    <ParticlesProvider init={loadEngine}>
      <Particles id="tsparticles" options={options} />
    </ParticlesProvider>
  );
}
