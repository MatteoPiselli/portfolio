import Footer from "@/components/layout/Footer";
import Contact from "@/components/sections/Contact";
import Experiences from "@/components/sections/Experiences";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import ParticlesBackground from "@/components/ui/ParticlesBackground";
import ScrollToTop from "@/components/ui/ScrollToTop";

export default function HomePage() {
  return (
    <>
      <Hero />
      <main>
        <Skills />
        <Projects />
        <Experiences />
        <Contact />
      </main>
      <ScrollToTop />
      <Footer />
      <ParticlesBackground />
    </>
  );
}
