# Portfolio – Matteo Piselli

Welcome to my portfolio!

Live site: [English](https://matteopiselli.dev/en) · [French](https://matteopiselli.dev)

## 🚀 Preview

This project highlights my skills, projects and professional experiences through a modern, responsive and animated interface.

## ✨ Features

- **Presentation**: "About me" section with photo and description.
- **Stack**: Skills sorted by categories (Frontend, Backend, Mobile, Design...).
- **Projects**: Interactive cards with links to GitHub repositories and deployed sites, details in an accessible pop-up (Escape to close).
- **Experiences**: My professional experiences.
- **Contact**: Form connected to Formspree, with client-side validation.
- **Two languages**: French on `/`, English on `/en`, both static, with `hreflang` links.
- **Responsive navigation**: Animated burger menu (only visible on mobile).
- **Dark / light mode**: Saved in the browser, applied before the first paint (no flash).
- **Scroll to Top**: Button for scrolling to the top of the page (only visible on desktop).
- **Visual effects**: Animated background (particles).

## 🛠️ Technologies used

- **Next.js 16** (App Router) & **React 19**
- **TypeScript**
- **Tailwind CSS 4** (design & responsive)
- **Framer Motion** (animations)
- **React Icons** (icons)
- **tsParticles** (background)
- **Formspree** (contact form)
- **Jest** & **Testing Library** (tests)

## 🗂️ Project structure

```
src/
  app/                 One root layout and page per language: (fr) for /, (en) for /en, RootDocument (fonts, theme script), global styles
  components/
    layout/            NavBar, Footer
    sections/          Hero, Skills, Projects, Experiences, Contact
    ui/                Reusable pieces: Modal, ThemeToggle, SocialLinks, ThemedImage…
  data/                Site content: projects, experiences, skills, links
  i18n/                Languages and interface text (dictionaries/fr.ts, dictionaries/en.ts)
  hooks/               useTheme, useScrollVisibility, useLockBodyScroll
  lib/                 Logic without UI: form validation, project links, SEO metadata, theme constants
  types/               Shared TypeScript types
public/                Static images and resources
```

To add a project or an experience, edit the files in `src/data/` only. Translated fields take a `{ fr, en }` value: a missing translation fails the type check.

## 🧑‍💻 Development

```bash
yarn install
yarn dev        # http://localhost:3001
yarn lint
yarn typecheck
yarn test
yarn build
```

The contact form needs a Formspree form ID in `.env.local`:

```
NEXT_PUBLIC_FORM_ID=your_form_id
```

## 📦 Deployment

Deployed on Vercel.

---

**Contact**
[LinkedIn](https://www.linkedin.com/in/matteo-piselli/)
[GitHub](https://github.com/MatteoPiselli)

---

© Matteo Piselli – 2025
