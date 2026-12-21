import { FiGithub, FiLinkedin } from "react-icons/fi";
import type { NavLink, SocialLink } from "@/types";

export const site = {
  name: "Matteo Piselli",
  role: "Développeur full stack web et mobile",
  url: "https://matteopiselli.dev",
  title: "Matteo Piselli · Développeur full stack web et mobile",
  description:
    "Portfolio de Matteo Piselli, développeur full stack web et mobile : projets, stack technique et expériences.",
  email: "pro.matteo.piselli@gmail.com",
  phone: "+33 6 48 35 73 19",
} as const;

export const navLinks: NavLink[] = [
  { href: "#skills", label: "Stack" },
  { href: "#projects", label: "Projets" },
  { href: "#experiences", label: "Expériences" },
  { href: "#contact", label: "Contact" },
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
