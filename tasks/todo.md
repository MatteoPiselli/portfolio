# Refonte de l'architecture du portfolio

## Constat (analyse du 20/12/2026)

Stack actuelle : Next.js 12.1.6 (Pages Router), React 18, JavaScript, Tailwind 3, Framer Motion, Formspree, react-particles. Jest est configuré mais il n'y a aucun test.

### Architecture
- Tous les composants sont à plat dans `components/`, avec un mélange de `.js` et `.jsx`.
- `Home.jsx` est la vraie page : il assemble toutes les sections au lieu de `pages/index.jsx`.
- Les données (projets, expériences, compétences) sont codées en dur dans les composants.
- Pas de TypeScript, de `src/`, de `hooks/`, de `data/` ni de `types/`.

### Duplications
- Les liens GitHub et LinkedIn sont répétés 4 fois (Home, NavBar mobile, Footer, données projets).
- Les liens de navigation sont dupliqués entre le menu desktop et le menu mobile.
- La détection du thème (MutationObserver sur `data-theme`) est recopiée dans 3 composants : ThemeToggle, Projects et Particles.
- Le bouton de lien « badge » de la modale projet est copié 4 fois.

### Bugs et qualité
- `project.title === "Portfolio v2"` et `=== "SummonerFinder.gg"` sont des conditions codées en dur. Il faut des champs de données à la place (`image: { light, dark }`, `warning`).
- Flash de thème au chargement : le thème par défaut est `dark`, mais `:root` est clair et il n'y a aucun script d'initialisation avant l'hydratation.
- `console.log(engine)` et `console.log(container)` restent en production (Particles).
- Le footer ouvre GitHub et LinkedIn via `next/link`, dans le même onglet.
- HTML invalide : un `<div>` est placé dans un `<ul>` (menu mobile).
- Accessibilité : le burger n'a pas d'`aria-label`, la modale n'a ni `role="dialog"` ni fermeture avec Échap, et les alt d'images sont faibles (« photo-portrait »).
- Le commentaire de `emailRegex` annonce `._%+-`, mais la regex refuse `_`, `%` et `+`.
- `layout="fill"` de `next/image` est obsolète dans les versions récentes.
- `id="experiences"` est posé sur le `<h2>` au lieu de la `<section>`.
- Les listes utilisent l'index comme `key`.
- Sécurité : Next 12.1.6 est ancien et fait l'objet d'avis de sécurité connus. `react-particles` v2 est remplacé par `@tsparticles/react`.

## Décisions à valider

1. **Stack** : CLAUDE.md indique React Native, Expo et NativeWind, mais ce projet est un site web. Proposition : **garder Next.js** et passer à **TypeScript** et Tailwind. Expo web serait un mauvais choix pour un site vitrine qui doit être indexé par Google.
2. **Version de Next.js** : proposition de migrer vers la dernière version stable, avec l'App Router. Les versions exactes seront vérifiées sur Context7 au moment de la migration.
3. **Dossier** : le projet n'a pas de backend (le formulaire passe par Formspree). Proposition : garder le projet à la racine, sans créer de `frontend/`.

## Plan

### Étape 1 : Fondations
- [x] Créer une branche `refonte/architecture`
- [x] Mettre à jour Next.js et React, et ajouter TypeScript (`tsconfig.json` en mode strict)
- [x] Mettre à jour Tailwind, ESLint et Jest pour TypeScript

### Étape 2 : Arborescence cible
```
src/
  app/                 layout.tsx (metadata SEO, script de thème), page.tsx, globals.css
  components/
    layout/            NavBar, Footer
    sections/          Hero, Skills, Projects, Experiences, Contact
    ui/                ThemeToggle, ScrollToTop, ParticlesBackground, SocialLinks,
                       Badge, LinkPill, Modal, ProjectCard, ExperienceCard
  data/                projects.ts, experiences.ts, skills.tsx, site.ts (nom, liens, nav)
  hooks/               useTheme.ts, useScrollVisibility.ts, useLockBodyScroll.ts
  lib/                 validation.ts (règles du formulaire de contact)
  types/               index.ts (Project, Experience, Skill…)
public/                (inchangé)
tests/ ou __tests__/   tests Jest
```

### Étape 3 : Refactorisation sans changement visuel
- [x] Déplacer toutes les données dans `src/data/`, avec des types
- [x] Créer un `ThemeProvider`/`useTheme` unique pour remplacer les 3 MutationObserver, et ajouter un script anti-flash dans le layout
- [x] Remplacer les conditions sur le titre par des champs de données (`image.light/dark`, `warning`)
- [x] Créer les composants `SocialLinks`, `NavLinks`, `LinkPill` et `Modal` pour supprimer les duplications
- [x] Corriger les bugs listés (console.log, liens externes, HTML invalide, a11y, regex, `next/image`, ids, keys)
- [x] Migrer les particules vers `@tsparticles/react`

### Étape 4 : Tests
- [x] Tests unitaires de `lib/validation.ts`
- [x] Tests de rendu : sections, modale projet (ouverture, fermeture, Échap), formulaire de contact (erreurs)
- [x] Test de `useTheme` (bascule et persistance)

### Étape 5 : Vérification
- [x] `yarn lint`, `yarn test` et `yarn build` sans erreur
- [x] Vérification visuelle dans le navigateur, en clair et en sombre, sur desktop et mobile, en comparant avec `main`
- [x] Lancer /simplify puis /security-review avant chaque commit
- [x] Mettre à jour le README (structure et stack)
- [ ] Ouvrir une PR (titre et description en français), en attente de validation

## Bilan (20/12/2026)

**Fait**
- Stack : Next.js 16.5 (App Router, Turbopack), React 19.3, TypeScript 5.9 strict, Tailwind 4.3, ESLint 9, Jest 30 et Testing Library.
- Arborescence `src/` : app, components (layout/sections/ui), data, hooks, lib, types. Le contenu (projets, expériences, compétences, liens) se trouve uniquement dans `src/data/`.
- Thème : l'attribut `data-theme` est l'unique source de vérité. `useTheme` repose sur `useSyncExternalStore`, un script inline évite le flash et les images par thème passent par la variante CSS `dark:`.
- Corrections : regex email, liens externes du footer, HTML invalide, accessibilité (burger, modale avec Échap et `role="dialog"`, labels), `console.log` supprimés, polices réellement chargées (`next/font`), défilement horizontal entre 768 et 1535 px (grille Stack) et dû à l'orbite du hero.
- Particules : migration vers `@tsparticles/react` v4, bundle chargé à la demande, 60 fps.
- `lucide-react`, `sharp` et `dotenv` supprimés. framer-motion est conservé.
- 34 tests (validation, liens projets, useTheme, modale projets, formulaire de contact).

**Vérifié**
- `yarn lint`, `yarn typecheck`, `yarn test` et `yarn build` passent.
- Navigateur : thème sombre et clair, rechargement sans flash, modale, erreurs du formulaire, mobile (375 px) et menu burger, aucune erreur console.
- /simplify et /security-review : aucune vulnérabilité trouvée.

**Restant / à décider**
- Audit : 5 alertes modérées, uniquement dans les dépendances de dev de Jest (glob, minimatch).
- ESLint 10 nécessite Node ≥ 22.18 (la machine a la 22.14).
- Décisions de Matteo : garder framer-motion, garder la regex email qui accepte `+` et `_` (conforme à la RFC 5322).
- Ajouté ensuite : couleurs de thème `link`, `danger`, `success` et `submit-hover` (une valeur par thème) à la place des couleurs codées en dur. Express suit désormais la couleur du texte.
- Idée non appliquée : rendre la section Projets server-side avec un îlot client.

---

# Correctifs responsive (21/12/2026)

Constat (capture à ~760 px) : le menu desktop s'affiche dès `md` dans une pilule à 50 % trop étroite, le nom et « Stack Tech » passent sur deux lignes, les réseaux et le bouton de thème (en `absolute right-20`) chevauchent la navbar, et une barre de défilement horizontale apparaît. Le hero passe en deux colonnes trop tôt.

- [x] Navbar : menu desktop à partir de `lg`, pilule `w-fit` sans retour à la ligne, réseaux et thème dans le flux (plus d'`absolute`)
- [x] Hero : contenu dans le flux (plus d'`absolute inset-0`), deux colonnes à partir de `lg`
- [x] Vérifier 375 / 768 / 1024 / 1440 px, clair et sombre, sans défilement horizontal
- [x] Envoyer les rendus dans Figma pour validation avant le push

## Bilan (21/12/2026)

- Navbar : menu complet à partir de `lg` (1024 px), burger en dessous. La pilule s'ajuste à son contenu. Les réseaux et le bouton de thème desktop sont rendus par `NavBar` à côté de la pilule : le seuil desktop n'est défini que dans ce composant.
- Hero : contenu dans le flux (`flex-1`) au lieu de `absolute inset-0`, deux colonnes à partir de `lg`.
- Vérifié : 375, 765, 768, 1024, 1280 et 1440 px, thèmes clair et sombre, menu burger, aucun défilement horizontal. `yarn lint`, `yarn typecheck`, `yarn test`, `yarn build`.
- /simplify : `relative` inutile retiré, réseaux et thème regroupés dans `NavBar`. /security-review : aucune vulnérabilité.
- Rendu avant/après validé par Matteo dans Figma.

---

# Thème « Minuit » (accord avec la photo de profil) — 21/12/2026

Branche `feat/theme-minuit`, dans le worktree `.claude/worktrees/feat-theme-minuit`.

- [x] Remplacer les gris neutres par des gris bleu nuit dans `globals.css` (clair et sombre), sans renommer les tokens
- [x] Ajouter un token `accent` (sombre `#3b9eff`, clair `#1a6fe0`)
- [x] Appliquer l'accent : bouton Envoyer (sombre), liens, focus des champs, contour de la photo, particules
- [x] Vérifier les contrastes WCAG AA des paires texte/fond
- [x] `yarn typecheck`, `yarn lint`, `yarn test`, `yarn build`
- [x] Vérification visuelle en sombre et en clair, desktop et mobile

## Bilan (21/12/2026)

**Fait**
- Gris neutres remplacés par des gris bleu nuit (fond sombre `#060a14`, fond clair `#f6f8fc`), noms de tokens inchangés.
- Nouveau token `accent` : contour de la photo et particules ; bouton Envoyer en bleu en sombre, liens et focus teintés.
- `hover` clair assombri (`#5d7190`) pour passer l'AA, l'ancien gris était à 3,3:1.

**Vérifié**
- Contrastes texte/fond ≥ 4,5:1 sur toutes les paires (body, card, surface, badge, bouton).
- `yarn typecheck`, `yarn lint`, `yarn test` (34), `yarn build`.
- Navigateur : sombre et clair, desktop 1024 px et mobile 375 px, aucune erreur console liée au thème.

- /simplify : `submit` sombre pointe sur `var(--color-accent)`. Les particules lisent `--color-accent` à l'exécution (une seule source de vérité) via `paint.color`. L'ancien `particles.color` était ignoré par la v4 : les particules étaient blanches dans les deux thèmes.

**Remarqué, hors périmètre**
- Vers 756 px, un `h3` de la section Stack déborde de 4 px (défilement horizontal).
- `placeholder:text-gray-400`, `text-gray-300` (Projects) et `scrollbar-thumb-gray-600` restent des gris neutres non liés aux tokens.

---

# Débordement du h3 et derniers gris (21/12/2026)

Branche `fix/debordement-h3-gris`, dans le worktree `.claude/worktrees/fix-h3-gris`.

- [x] h3 de la section Stack : `md:ml-2` + `md:w-full` dépassait la colonne de 8 px. Remplacé par `md:pl-2` (même retrait, sans débordement)
- [x] Placeholder des champs : `gray-400` → nouveau token `muted` (texte et éléments discrets, distinct de `hover` qui sert au survol des liens)
- [x] Barre de défilement : `gray-600` → token `muted`
- [x] Section Stack : ajout de `px-4` comme les autres sections (cause racine : la grille touchait le bord de l'écran)
- [x] Voile des modales et des avertissements sur image : noir → nouveau token fixe `scrim` (`#060a14`), opacités inchangées ; texte `white/80`
- [x] Vérifié : pas de défilement horizontal à 375, 756, 790, 1009 et 1589 px ; couleurs calculées dans le navigateur ; typecheck, lint, 34 tests, build

---

# Section Stack : colonnes par couche (21/12/2026)

Branche `feat/stack-par-couches`, dans le worktree `.claude/worktrees/stack-par-couches`.
Maquette retenue : option 5, « Colonnes par couche » (`design/stack-technique/5-colonnes-par-couche.svg` dans le dépôt principal, non commité).

## Spécification
- Trois cartes côte à côte en desktop (`md:grid-cols-3`), empilées en mobile.
- Chaque carte : barre d'accent, numéro (01, 02, 03), titre `h3`, phrase de contexte, séparateur, puis la liste des technos (icône + nom).
  - **01 Interface** (« Applications web et mobiles ») : React, Next.js, TypeScript, Tailwind CSS, React Native, Expo
  - **02 Serveur et données** (« API REST et base NoSQL ») : Node.js, Express.js, MongoDB
  - **03 Workflow** (« Du design au déploiement ») : Figma, Git/GitHub, Copilot, Vercel, Expo Go
- Desktop uniquement : petite flèche décorative (`aria-hidden`) entre les cartes, pour figurer le passage d'une couche à l'autre.
- Uniquement des tokens du thème (`bg-card`, `border-input-border`, `text-secondary`, `bg-accent`…) : les thèmes clair et sombre suivent sans code en plus.
- Accessibilité : `h3` par carte, listes `ul`/`li`, icônes `aria-hidden`.

## Étapes
- [x] Préparer le worktree : `yarn install --frozen-lockfile` et copie de `.env.local`
- [x] Données : `src/data/skills.ts` regroupé en 3 couches, champ `description` ajouté au type `SkillCategory`
- [x] Composant : réécrire `src/components/sections/Skills.tsx` selon la spécification
- [x] Test : `src/components/sections/__tests__/Skills.test.tsx` (3 titres de couche, toutes les technos rendues, icônes masquées aux lecteurs d'écran)
- [x] Vérifier : typecheck, lint, tests, build, et navigateur en sombre et clair, à 375, 768, 1024 et 1440 px (pas de défilement horizontal)
- [x] /simplify puis /security-review, puis commit, push et PR en français
- [ ] Après la fusion : supprimer la branche et le worktree, revenir sur `main`, et supprimer le dossier `design/` des maquettes

## Bilan
- Grille : une colonne centrée (`max-w-md`) sous 1024 px, trois colonnes à partir de `lg`. À 768 px, les trois colonnes faisaient 222 px et « Tailwind CSS » passait sur deux lignes.
- /simplify : `iconClassName` (chaîne Tailwind dans les données) remplacé par `onBadge`. Le composant gère la pastille (28 px) et la taille du logo (16 px). L'écart de la grille est déclaré une seule fois (`--cards-gap`) et la flèche se centre dessus, quelle que soit sa taille. Commentaire redondant et cast du test retirés.
- /security-review : aucun constat (données statiques, rendu échappé par React).
- Vérifié : typecheck, lint, 37 tests (3 nouveaux), build ; navigateur en sombre et clair à 375, 768, 1024 et 1440 px, sans défilement horizontal ni erreur console.
