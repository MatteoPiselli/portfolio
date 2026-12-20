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

// Le logo Expo est noir : on le pose sur une pastille pour qu'il reste lisible
const expoIconClassName = "bg-inverse rounded-full p-2";

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    skills: [
      { name: "React", icon: FaReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Typescript", icon: SiTypescript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    name: "Mobile",
    skills: [
      { name: "React Native", icon: FaReact },
      { name: "Expo", icon: SiExpo, iconClassName: expoIconClassName },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express.js", icon: SiExpress },
    ],
  },
  {
    name: "Database",
    skills: [{ name: "MongoDB", icon: SiMongodb }],
  },
  {
    name: "Outils",
    skills: [
      { name: "Git/GitHub", icon: FaGithub },
      { name: "Copilot", icon: SiGithubcopilot },
      { name: "Vercel", icon: SiVercel },
      { name: "Expo Go", icon: SiExpo, iconClassName: expoIconClassName },
    ],
  },
  {
    name: "Design",
    skills: [{ name: "Figma", icon: SiFigma }],
  },
];
