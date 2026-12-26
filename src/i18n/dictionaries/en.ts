import { MESSAGE_MAX_LENGTH } from "@/lib/validation";
import type { Dictionary } from "./fr";

export const en: Dictionary = {
  nav: {
    label: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  theme: {
    label: "Dark mode",
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
  },
  scrollToTop: "Back to top",
  close: "Close",
  techStack: "Tech stack",
  hero: {
    eyebrow: "Full-stack developer · web and mobile",
    title: "Web and mobile apps, from the database to the interface",
    intro:
      "I build with MongoDB, Express, React and Node.js. For mobile, I use React Native and Expo.",
    contact: "Contact me",
    projects: "View projects",
    portraitAlt: "Portrait of Matteo Piselli in front of screens showing code",
    mainStack: "Main stack",
  },
  skills: {
    title: "Tech stack",
    subtitle: "The tools I use on my projects",
  },
  projects: {
    title: "Projects",
    subtitle: "Two web apps and two mobile apps",
    mobileApp: "Mobile app",
    more: "Learn more",
    developers: "Developers",
    previewAlt: (project) => `Preview of ${project}`,
    linkLabel: (link, project) => `${link}: ${project}`,
    links: {
      site: { label: "Site", title: "Visit the site" },
      demo: { label: "Demo", title: "Watch the demo video" },
      repoFront: { label: "Front", title: "View the frontend code on GitHub" },
      repoBack: { label: "Back", title: "View the backend code on GitHub" },
      repo: { label: "Code", title: "View the code on GitHub" },
    },
  },
  experiences: {
    title: "Experience",
    subtitle: "Two web development internships",
    logoAlt: (company) => `${company} logo`,
    visitSite: (company) => `Visit the ${company} site`,
  },
  contact: {
    title: "Shall we work together?",
    subtitle: "Write to me using this form and I'll reply by email",
    fields: {
      name: {
        label: "Name",
        placeholder: "Your name",
        error: "Name can only contain letters, spaces and hyphens.",
      },
      email: {
        label: "Email",
        placeholder: "your@email.com",
        error: "Invalid email.",
      },
      message: {
        label: "Message",
        placeholder: "Your message",
        error: `Message required (max ${MESSAGE_MAX_LENGTH} characters)`,
      },
    },
    submit: "Send",
    submitting: "Sending…",
    successTitle: "Thank you for your message",
    successText: "I'll get back to you as soon as possible.",
  },
};
