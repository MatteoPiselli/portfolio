"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { navLinks, site } from "@/data/site";
import SocialLinks from "@/components/ui/SocialLinks";
import ThemeToggle from "@/components/ui/ThemeToggle";

const linkClassName = "text-main transition-colors hover:text-hover";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  // Le seuil desktop (lg) est géré ici seul : en dessous, burger avec réseaux et thème dans le menu ;
  // au-dessus, liens dans la pilule, réseaux et thème à côté.
  return (
    <div className="flex w-full items-center justify-center gap-6">
      <nav
        aria-label="Navigation principale"
        className={`w-[90%] max-w-xl bg-nav text-main shadow-md lg:w-fit lg:max-w-none ${
          isOpen ? "rounded-t-2xl" : "rounded-full"
        }`}
      >
        <div className="flex items-center justify-between gap-8 px-6 py-4 lg:px-8">
          <span className="text-xl font-bold tracking-wide whitespace-nowrap">{site.name}</span>

          {/* Menu desktop */}
          <ul className="hidden gap-6 font-light whitespace-nowrap lg:flex xl:gap-8">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className={linkClassName}>
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* Burger : mobile uniquement */}
          <button
            type="button"
            className="text-main lg:hidden"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {isOpen ? <FiX aria-hidden size={28} /> : <FiMenu aria-hidden size={28} />}
          </button>
        </div>

        {/* Menu mobile */}
        <AnimatePresence>
          {isOpen && (
            <div className="relative w-full">
              <motion.div
                id="mobile-menu"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="absolute -mt-px w-full rounded-b-2xl bg-nav px-6 pb-2 shadow-md lg:hidden"
              >
                <ul className="flex flex-col space-y-3 font-light">
                  {navLinks.map(({ href, label }) => (
                    <li key={href}>
                      <a href={href} onClick={close} className={linkClassName}>
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex items-center justify-between border-t border-line pt-4 pb-2">
                  <SocialLinks />
                  <ThemeToggle />
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </nav>

      <div className="hidden items-center gap-4 lg:flex">
        <SocialLinks />
        <ThemeToggle />
      </div>
    </div>
  );
}
