import { FiGithub, FiLinkedin } from "react-icons/fi";
import type { NavLink, SocialLink } from "@/types";

export const site = {
  name: "Matteo Piselli",
  role: {
    fr: "Développeur full stack web et mobile",
    en: "Full-stack web and mobile developer",
  },
  url: "https://matteopiselli.dev",
  title: {
    fr: "Matteo Piselli · Développeur full stack web et mobile",
    en: "Matteo Piselli · Full-stack web and mobile developer",
  },
  description: {
    fr: "Portfolio de Matteo Piselli, développeur full stack web et mobile.",
    en: "Portfolio of Matteo Piselli, full-stack web and mobile developer.",
  },
  email: "pro.matteo.piselli@gmail.com",
  phone: "+33 6 48 35 73 19",
} as const;

export const navLinks: NavLink[] = [
  { href: "#skills", label: { fr: "Stack", en: "Stack" } },
  { href: "#projects", label: { fr: "Projets", en: "Projects" } },
  { href: "#experiences", label: { fr: "Expériences", en: "Experience" } },
  { href: "#contact", label: { fr: "Contact", en: "Contact" } },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/MatteoPiselli", icon: FiGithub },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/matteo-piselli/",
    icon: FiLinkedin,
  },
];

/** Technos principales, affichées en étiquettes sous le portrait du hero. */
export const heroStack = ["MongoDB", "Express", "React", "Node.js", "React Native"];
