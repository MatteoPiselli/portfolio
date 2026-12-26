import { FaGithub, FaNodeJs, FaReact, FaVial } from "react-icons/fa";
import {
  SiClaudecode,
  SiExpo,
  SiExpress,
  SiFigma,
  SiGithubactions,
  SiJest,
  SiMongodb,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiZod,
} from "react-icons/si";
import type { SkillCategory } from "@/types";

// Trois couches, de l'interface jusqu'au déploiement
export const skillCategories: SkillCategory[] = [
  {
    name: "Interface",
    description: "Applications web et mobiles",
    skills: [
      { name: "React", icon: FaReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "React Native", icon: FaReact },
      { name: "Expo", icon: SiExpo, onBadge: true },
    ],
  },
  {
    name: "Serveur et données",
    description: "API REST et base NoSQL",
    skills: [
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express.js", icon: SiExpress },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Zod", icon: SiZod },
    ],
  },
  {
    name: "Tests et outils",
    description: "De la maquette au déploiement",
    skills: [
      { name: "Jest", icon: SiJest },
      // Supertest n'a pas de logo dans react-icons : icône générique de test
      { name: "Supertest", icon: FaVial },
      { name: "GitHub Actions", icon: SiGithubactions },
      { name: "Git/GitHub", icon: FaGithub },
      { name: "Vercel", icon: SiVercel },
      { name: "Figma", icon: SiFigma },
      { name: "Claude Code", icon: SiClaudecode },
    ],
  },
];
