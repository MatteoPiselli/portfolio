"use client";

import { useMemo } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import type { Engine, ISourceOptions } from "@tsparticles/engine";
import { useTheme } from "@/hooks/useTheme";

const PARTICLE_COLORS = { light: "#232526", dark: "#EEEEEE" } as const;

// Chargé à la demande : le bundle « slim » reste hors du JavaScript initial de la page.
// Fonction de module, donc stable comme l'exige ParticlesProvider.
async function loadEngine(engine: Engine) {
  const { loadSlim } = await import("@tsparticles/slim");
  await loadSlim(engine);
}

export default function ParticlesBackground() {
  const { theme } = useTheme();

  const options = useMemo<ISourceOptions>(
    () => ({
      fpsLimit: 60,
      detectRetina: true,
      particles: {
        color: { value: PARTICLE_COLORS[theme] },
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
    }),
    [theme],
  );

  return (
    <ParticlesProvider init={loadEngine}>
      <Particles id="tsparticles" options={options} />
    </ParticlesProvider>
  );
}
