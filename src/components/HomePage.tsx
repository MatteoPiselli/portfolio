import Footer from "@/components/layout/Footer";
import Contact from "@/components/sections/Contact";
import Experiences from "@/components/sections/Experiences";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import ScrollToTop from "@/components/ui/ScrollToTop";
import type { Locale } from "@/i18n/config";

export default function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <Hero locale={locale} />
      <main>
        <Skills locale={locale} />
        <Projects locale={locale} />
        <Experiences locale={locale} />
        <Contact locale={locale} />
      </main>
      <ScrollToTop locale={locale} />
      <Footer locale={locale} />
    </>
  );
}
