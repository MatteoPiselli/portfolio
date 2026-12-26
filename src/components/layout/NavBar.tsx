"use client";

import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { navLinks, site } from "@/data/site";
import LanguageSwitch from "@/components/ui/LanguageSwitch";
import SocialLinks from "@/components/ui/SocialLinks";
import ThemeToggle from "@/components/ui/ThemeToggle";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

const linkClassName = "text-secondary transition-colors hover:text-main";

export default function NavBar({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).nav;
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  // Le seuil desktop (lg) est géré ici seul : en dessous, un bouton menu avec réseaux et thème dans le panneau ;
  // au-dessus, liens, réseaux et thème sur une seule ligne.
  return (
    <nav aria-label={t.label} className="shell relative">
      <div className="flex h-16 items-center justify-between gap-8">
        <a href="#" className="text-[17px] font-medium">
          {site.name}
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex gap-6 text-[15px]">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className={linkClassName}>
                  {label[locale]}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1 border-l border-line pl-6">
            <SocialLinks />
            <LanguageSwitch locale={locale} />
            <ThemeToggle locale={locale} />
          </div>
        </div>

        {/* Bouton menu : mobile uniquement */}
        <button
          type="button"
          className="icon-button -mr-2 lg:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? t.closeMenu : t.openMenu}
        >
          {isOpen ? <FiX aria-hidden size={18} /> : <FiMenu aria-hidden size={18} />}
        </button>
      </div>

      {/* Menu mobile : toujours rendu, ouvert et fermé en CSS (fondu et montée de 6 px) */}
      <div
        id="mobile-menu"
        className={`absolute inset-x-6 top-16 z-30 rounded-2xl border border-line bg-card p-2 shadow-overlay transition-[opacity,translate,visibility] duration-200 lg:hidden ${
          isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0"
        }`}
      >
        <ul className="flex flex-col">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                onClick={close}
                className="flex h-11 items-center rounded-lg px-3 text-[15px] transition-colors hover:bg-raised"
              >
                {label[locale]}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex items-center justify-between border-t border-line px-1 pt-2">
          <SocialLinks />
          <div className="flex items-center gap-1">
            <LanguageSwitch locale={locale} />
            <ThemeToggle locale={locale} />
          </div>
        </div>
      </div>
    </nav>
  );
}
