import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiExpress, SiMongodb, SiNodedotjs, SiReact } from "react-icons/si";
import type { IconType } from "react-icons";
import type { NavLink, SocialLink } from "@/types";

export const site = {
  name: "Matteo PISELLI",
  role: "Développeur Full Stack Web & Mobile",
  url: "https://matteopiselli.dev",
  title: "Matteo PISELLI - Portfolio",
  description:
    "Bienvenue sur mon portfolio ! Vous y découvrirez mes projets et mes expériences en développement web et mobile.",
  email: "pro.matteo.piselli@gmail.com",
  phone: "+33 6 48 35 73 19",
} as const;

export const navLinks: NavLink[] = [
  { href: "#skills", label: "Stack Tech" },
  { href: "#projects", label: "Projets" },
  { href: "#experiences", label: "Expériences" },
  { href: "#contact", label: "Contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/MatteoPiselli", icon: FaGithub },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/matteo-piselli/",
    icon: FaLinkedin,
  },
];

/** Les 4 technos de la stack MERN : titre, accroche et icônes en orbite. */
export const mernStack: {
  letter: string;
  rest: string;
  /** Couleur de la marque. Sans couleur, on garde celle du texte (suit le thème). */
  color?: string;
  icon: IconType;
}[] = [
  { letter: "M", rest: "ongoDB", color: "#00ED64", icon: SiMongodb },
  // Logo monochrome : pas de couleur, pour rester lisible dans les deux thèmes
  { letter: "E", rest: "xpress.js", icon: SiExpress },
  { letter: "R", rest: "eact", color: "#61DAFB", icon: SiReact },
  { letter: "N", rest: "ode.js", color: "#339933", icon: SiNodedotjs },
];
