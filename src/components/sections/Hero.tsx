import Image from "next/image";
import { mernStack } from "@/data/site";
import NavBar from "@/components/layout/NavBar";
import SocialLinks from "@/components/ui/SocialLinks";
import ThemeToggle from "@/components/ui/ThemeToggle";

// Position de chaque icône sur l'orbite : haut, droite, bas, gauche
const orbitPositions = [
  "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2",
  "top-1/2 right-0 translate-x-1/2 -translate-y-1/2",
  "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
  "top-1/2 left-0 -translate-x-1/2 -translate-y-1/2",
];

/** « A, B, C et D. » : séparateur à placer après l'élément `index`. */
function listSeparator(index: number, length: number) {
  if (index === length - 1) return ".";
  return index === length - 2 ? " et " : ", ";
}

export default function Hero() {
  return (
    // overflow-x-clip : en tournant, les coins du conteneur d'orbite dépassent et créaient un défilement horizontal
    <header className="relative min-h-screen w-full overflow-x-clip bg-linear-to-b bg-fade">
      {/* Navigation */}
      <div className="mt-12 flex items-center justify-center">
        <NavBar />
        <div className="absolute right-20 z-20 hidden items-center space-x-4 md:flex">
          <SocialLinks />
          <ThemeToggle />
        </div>
      </div>

      {/* À propos */}
      <div className="absolute inset-0 z-10 flex items-center justify-center px-6">
        <div className="flex w-full max-w-4xl flex-col items-center gap-8 text-main md:flex-row">
          <div className="flex-1 text-center md:text-left">
            <h1 className="mt-16 mb-4 text-2xl font-bold md:mt-0 md:text-3xl">
              Développeur Full Stack <br className="md:hidden" />
              {mernStack.map(({ letter, color }) => (
                <span key={letter} style={{ color }}>
                  {letter}
                </span>
              ))}{" "}
              💻 📱
            </h1>
            <div className="space-y-4 text-lg font-thin">
              <p className="italic">
                Je crée des applications web et mobiles avec{" "}
                {mernStack.map(({ letter, rest, color }, index) => (
                  <span key={letter}>
                    <span className="font-bold" style={{ color }}>
                      {letter}
                    </span>
                    {rest}
                    {listSeparator(index, mernStack.length)}
                  </span>
                ))}
              </p>
              <p>
                Spécialisé dans la stack <span className="font-bold">MERN</span>, je
                développe des applications performantes, modernes et évolutives.
              </p>
              <p>
                Que ce soit pour un <span className="font-bold">MVP</span>, une
                application <span className="font-bold">SaaS</span> ou une solution{" "}
                <span className="font-bold">sur mesure</span>, je m&apos;attache à
                livrer du code propre, maintenable et scalable.
              </p>
            </div>
          </div>

          {/* Photo et icônes en orbite */}
          <div className="relative flex h-[280px] w-[280px] items-center justify-center">
            <div className="absolute inset-0 animate-spin-slow" aria-hidden>
              {mernStack.map(({ letter, color, icon: Icon }, index) => (
                <div key={letter} className={`absolute ${orbitPositions[index]}`}>
                  <div className="animate-spin-reverse">
                    <Icon className="text-4xl" style={{ color }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="relative z-10 h-[200px] w-[200px] overflow-hidden rounded-full shadow-lg ring-2 ring-accent">
              <Image
                src="/portrait.webp"
                alt="Portrait de Matteo Piselli"
                fill
                sizes="200px"
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
