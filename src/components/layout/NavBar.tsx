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

  return (
    <nav
      aria-label="Navigation principale"
      className={`z-20 mx-auto w-[90%] bg-nav text-main shadow-md md:w-[50%] ${
        isOpen ? "rounded-t-2xl" : "rounded-full"
      }`}
    >
      <div className="flex items-center justify-between px-4 py-4 md:px-8">
        <span className="text-xl font-bold tracking-wide">{site.name}</span>

        {/* Menu desktop */}
        <ul className="hidden space-x-8 font-light md:flex">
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
          className="text-main md:hidden"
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
              className="absolute -mt-px w-full rounded-b-2xl bg-nav px-4 pb-2 shadow-md md:hidden"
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
  );
}
