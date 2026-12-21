import Image from "next/image";
import { heroStack } from "@/data/site";
import NavBar from "@/components/layout/NavBar";
import TagList from "@/components/ui/TagList";

export default function Hero() {
  return (
    <header className="flex min-h-svh flex-col">
      <NavBar />

      <div className="shell flex flex-1 items-center py-16 lg:py-24">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="animate-fade-in">
            <p className="font-mono text-[13px] text-secondary">Développeur full stack · web et mobile</p>
            <h1 className="mt-4 text-4xl leading-[1.08] font-medium tracking-[-0.02em] text-balance sm:text-5xl">
              Des applications web et mobiles, de la base de données à l&apos;interface
            </h1>
            <p className="mt-6 max-w-xl text-lg/relaxed text-secondary">
              Je développe avec MongoDB, Express, React et Node.js. Pour le mobile, j&apos;utilise
              React Native et Expo.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#contact" className="btn-primary">
                Me contacter
              </a>
              <a href="#projects" className="btn-secondary">
                Voir les projets
              </a>
            </div>
          </div>

          {/* Le portrait est le seul élément lumineux de l'écran : rien ne lui fait concurrence */}
          {/* Pas d'animation d'entrée : le portrait est l'élément LCP et doit s'afficher tout de suite */}
          <figure className="mx-auto w-full max-w-sm lg:mr-0">
            <div className="relative aspect-4/5 overflow-hidden rounded-[20px] border border-line bg-raised">
              <Image
                src="/portrait.webp"
                alt="Portrait de Matteo Piselli devant ses écrans de code"
                fill
                // Photo carrée dans un cadre 4:5 : recadrée, elle est rendue à la hauteur du cadre (1,25 × sa largeur)
                sizes="(min-width: 432px) 480px, calc((100vw - 48px) * 1.25)"
                quality={90}
                priority
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4">
              <TagList items={heroStack} label="Stack principale" />
            </figcaption>
          </figure>
        </div>
      </div>
    </header>
  );
}
