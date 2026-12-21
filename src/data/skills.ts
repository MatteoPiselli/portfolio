import { FaGithub, FaNodeJs, FaReact } from "react-icons/fa";
import {
  SiExpo,
  SiExpress,
  SiFigma,
  SiGithubcopilot,
  SiMongodb,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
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
    ],
  },
  {
    name: "Workflow",
    description: "Du design au déploiement",
    skills: [
      { name: "Figma", icon: SiFigma },
      { name: "Git/GitHub", icon: FaGithub },
      { name: "Copilot", icon: SiGithubcopilot },
      { name: "Vercel", icon: SiVercel },
      { name: "Expo Go", icon: SiExpo, onBadge: true },
    ],
  },
];
