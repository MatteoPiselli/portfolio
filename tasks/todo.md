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

# Passe « unslop » : un portfolio qui a l'air dessiné (21/12/2026)

Méthode : skill [unslop](https://github.com/heydamir/unslop) de Damir Sokolovsky (@heydamir), CC BY 4.0. Seules ses consignes en Markdown ont été lues. Ses scripts n'ont été ni installés ni exécutés.

## Audit (signes relevés)

**Couleur et surfaces**
- Lettres M/E/R/N colorées aux couleurs des marques, dans le h1 et dans le paragraphe : plusieurs teintes dans le texte (`Hero.tsx`, `mernStack`)
- Particules bleues animées sur toute la page : décor qui ne dit rien du produit (`ParticlesBackground`)
- Anneau accent et `shadow-lg` autour du portrait, et `shadow-lg`/`shadow-xl` sur les cartes en thème sombre : la profondeur devrait venir des surfaces et des filets
- Écran de succès du formulaire en vert plein (`bg-success`)

**Icônes**
- Emoji dans l'interface : `💻 📱` (h1), `📌` et `✅` (Expériences)
- Icônes de 22 à 36 px selon les endroits, et une flèche `←` qui pointe à l'envers sur « Voir le site web »

**Typographie**
- Tout le texte courant est en mono (B612 Mono) : les paragraphes sont pénibles à lire
- `font-bold` partout, `font-thin` sur le texte du hero, italique pour l'emphase (hero, lien d'expérience)
- Titres en Title Case : « Stack Technique », « Expériences Professionnelles »
- Nom en capitales `PISELLI`

**Espacement et mise en page**
- `min-h-screen` sur chaque section : de grandes bandes vides entre les sections
- Rythme irrégulier (`mt-24`, `mb-12`, `pt-24`, `mb-8` sans logique commune)
- Sections toutes centrées et empilées, et en-têtes de section centrés avec un sous-titre générique
- Pilules partout (navigation, badges de stack, boutons), sans rayons imbriqués

**Texte**
- Points d'exclamation : description du site, « N'hésitez pas à m'écrire via ce formulaire ! », « Merci pour votre message ! »
- Formules interchangeables : « performantes, modernes et évolutives », « code propre, maintenable et scalable »
- Points finaux sur des textes courts (sous-titre Projets, pied de page)

**Mouvement**
- Orbite d'icônes qui tourne en boucle (`animate-spin-slow`)
- `hover:scale-105` et `transition` générique sur les liens, et menu mobile qui glisse de 20 px

**Niveau** : slop moyen. La palette « Minuit » et l'accent bleu accordé à la photo sont un vrai choix, donc on les garde comme marque. On corrige le reste avec les neuf passes.

## Direction (validée)

- **Produit** : le portfolio d'un développeur full stack web et mobile (React, Next.js, React Native, Node, MongoDB) qui montre ses projets et ses expériences pour décrocher des missions ou un poste
- **Caractère** : précis, nocturne, artisan
- **Monde** : l'atelier de nuit du développeur, une pièce sombre éclairée par la lumière bleue de l'écran, celle de la photo de profil
- **Moments** : (1) le portrait, seul élément lumineux du hero, sans orbite ; (2) les captures de projets, présentées comme de vraies fenêtres de navigateur
- **Signature** : les technos écrites comme des tokens de code, en petites étiquettes mono à coins de 4 px, partout où une stack apparaît (projets, expériences)

## Plan des passes

- [x] 1. Espacement : grille de 4 px, fin des `min-h-screen`, sections espacées de 96 à 128 px, paddings de cartes identiques
- [x] 2. Couleur : rampe « Minuit » légèrement désaturée, trois rôles de texte, filets à 8 %, plus d'ombres en sombre, accent réservé au bouton principal et à la sélection
- [x] 3. Icônes : plus d'emoji, une seule taille (18 px), couleur du rôle de texte, flèche corrigée
- [x] 4. Texte : titres en casse de phrase, plus de points d'exclamation ni de formules creuses, accroche du hero réécrite à partir des faits déjà présents
- [x] 5. Typographie : Geist pour l'interface et Geist Mono pour les métadonnées et la stack, poids 400 et 500, plus d'italique
- [x] 6. Mise en page : hero en deux colonnes (texte à gauche, portrait à droite), en-têtes de section alignés à gauche, navigation plus discrète
- [x] 7. Détails : rayons imbriqués (cartes 16, contrôles 8, étiquettes 4), focus visible, cartes projets en fenêtres
- [x] 8. Visuels : retrait des particules et de l'orbite, le portrait devient le moment fort
- [x] 9. Mouvement : une seule courbe `cubic-bezier(0.22, 1, 0.36, 1)`, transitions nommées, une seule entrée au chargement
- [x] Vérification : `yarn lint`, `yarn typecheck`, `yarn test`, captures en clair et en sombre, desktop et mobile
- [x] /simplify, /security-review, commit, PR

## Bilan

- Direction validée telle quelle. Particules et orbite retirées, polices Geist et Geist Mono, textes réécrits uniquement à partir des faits déjà présents
- Jetons : rampe « Minuit » à 3 rôles de texte, filets à 8–10 %, accent réservé aux liens, au focus et à la sélection. Le bouton principal reprend la couleur du texte, inversée
- Nouveaux utilitaires CSS `btn-primary`, `btn-secondary`, `icon-button`, `tag` (signature) et `shell`, plus un composant `Section` qui remplace `SectionHeader`
- Projets : les captures sont présentées comme des fenêtres de navigateur. Les liens vers le code restent dans la modale pour éviter les icônes GitHub en double
- Expériences : présentées en lignes datées (période en mono à gauche) au lieu de cartes
- Dépendances `@tsparticles/*` supprimées. Une seule famille d'icônes (Feather) pour l'interface, les logos de marque sont conservés dans la section Stack
- Vérifié : `yarn typecheck`, `yarn lint`, 37 tests, `yarn build`, captures en sombre et en clair (desktop), en mobile avec le menu, la modale, sans débordement horizontal ni erreur dans la console
- /simplify : `TagList`, `DashList` et `ProjectPreview` partagés, `details` structurés (`summary` + `highlights`), courbe d'animation par défaut et jeton `shadow-overlay`, framer-motion remplacé par une transition CSS (dépendance retirée), portrait sans animation d'entrée (LCP), `sizes` corrigé, Geist Mono non préchargée
- /security-review : aucune vulnérabilité

# Netteté du portrait du hero (21/12/2026)

- [x] Mesurer : image de 384 px affichée à 382 × 478 px (agrandie de 25 %)
- [x] Corriger `sizes` pour la taille rendue avec `object-cover`, qualité 90 autorisée dans `images.qualities`
- [x] Vérifier : 640 px servis sur ordinateur, 828 px sur mobile Retina, tests et build

## Bilan

- Cause : la photo carrée est recadrée dans un cadre 4:5, donc rendue à la hauteur du cadre, alors que `sizes` donnait sa largeur

# Contrastes : thème Minuit rangé selon les rôles Radix (21/12/2026)

Constat : texte `muted` entre 4,4 et 5,1:1, vert de succès à 3,1:1 en clair, filets et bordures de champs à 1,2:1.
Comparé à deux options dans des worktrees séparés : Radix slate tel quel (gris neutre, texte secondaire à 5,9:1 en clair) et une simple retouche des valeurs. Retenu : échelle Minuit en 12 étapes, rôles Radix.

- [x] Échelle `minuit-1` à `minuit-12` par thème (teinte de l'ancien `secondary`, luminances proches de Radix slate)
- [x] Étape 11 à 7:1 minimum, étape 8 à 3:1 minimum sur les fonds des champs
- [x] Jetons de rôle branchés sur l'échelle, nouveau jeton `field` pour les champs de saisie
- [x] Deux niveaux de texte : `muted` supprimé, ses usages passent à `secondary`
- [x] Placeholders à l'étape 10, accent, succès et erreur plus foncés en clair
- [x] Lint, typecheck, tests, build
- [x] Rendu vérifié dans les deux thèmes

## Bilan

| Rôle | Clair | Sombre |
|---|---|---|
| Texte principal (12) | 18,1:1 | 15,9:1 |
| Texte secondaire (11) | 8,4:1 (7,3 sur `raised`) | 10,2:1 |
| Placeholder (10) | 4,7:1 | 5,6:1 |
| Bordure de champ (8) | 3,1:1 | 3,2:1 |
| Accent / succès / erreur | 6,9 / 7,1 / 6,5:1 | 8,2 / 9,1 / 7,2:1 |

# Projet Kollek dans la section Projets (21/12/2026)

Les deux dépôts Kollek sont privés : le lien du projet est une vidéo de démo, comme pour Unimap+. L'aperçu est le logo Kollek sur fond blanc.

- [x] Aperçu `public/projets/kollek.png` en 2:1 (1400 × 700) : logotype rendu d'après les tokens de Kollek (`src/theme/tokens.json`), fond crème `#FFF8E1`, le même dans les deux thèmes du portfolio
- [x] Entrée `kollek` dans `src/data/projects.ts`, en tête de liste (projet le plus récent, 2026), sans `domain` (affiche « Application mobile »)
- [x] Textes : résumé et points clés relus avec /humaniser (deux énumérations en trois temps coupées)
- [x] Lien `site` : URL de la vidéo de démo fournie par Matteo
- [x] Lint, typecheck, tests, build
- [x] Rendu vérifié dans les deux thèmes (carte et modale)
- [x] Sous-titre de la section mis à jour : « Deux applications web et deux applications mobiles »

## Bilan

- Premier aperçu sur fond blanc refusé par Matteo : il ne reprenait pas le thème de Kollek. Une version sombre (fond `#141311`) a été essayée, puis retirée à la demande de Matteo : la version claire sert dans les deux thèmes
- Les PNG sont générés avec @resvg/resvg-js et la police Outfit de kollek-frontend, comme `assets/brand/generate.js`. À regénérer si les tokens de Kollek changent
- Le test des modales repère SummonerFinder et Unimap+ par leur titre dans leur carte, plus par leur position dans la grille
- Vérifié : lint, typecheck, 37 tests, build, carte et modale dans les deux thèmes, aucune erreur dans la console, vidéo Cloudinary en 200
- /simplify : test ciblé par carte. Ignoré : sous-titre sans nombres (le fait exact est voulu), libellé « Démo » au lieu de « Site » (même choix que pour Unimap+)
- /security-review : aucune vulnérabilité
- /simplify (aperçu crème) : rien à corriger. Ignoré : logo transparent sur le fond de la carte, qui reprendrait le fond du portfolio et pas celui de Kollek

# Grille des projets en 2 × 2 (21/12/2026)

Avec quatre projets sur trois colonnes, Portfolio v2 restait seul sur sa ligne.

- [x] Grille à deux colonnes dès 768 px, sans troisième colonne (cartes d'environ 476 px dans `max-w-5xl`)
- [x] `sizes` des aperçus ajusté à 476 px sur grand écran
- [x] Textes et stack de Kollek revus par Matteo (scan ISBN, mise à jour nocturne par GitHub Actions, Vitest, Supertest, Vercel)
- [x] Lint, typecheck, tests, build
- [x] Rendu vérifié sur ordinateur et sur mobile

## Bilan

- Cartes de 476 px à 1280 px de large (image servie en 640 px), une colonne de 327 px sur mobile, sans débordement horizontal
- /simplify : rien à corriger. /security-review : aucune vulnérabilité

# Contenu des données et retrait de « v2 » (21/12/2026)

- [x] « Portfolio v2 » devient « Portfolio » : titre, slug `portfolio`, images `portfolio-white.png` et `portfolio-black.png`
- [x] Textes de SummonerFinder.gg, Unimap+ et Portfolio réécrits avec /humaniser (participes en -ant, « sécurisée », énumérations retirés)
- [x] Tâches des deux stages réécrites
- [x] Entrée Kollek non modifiée : ses textes viennent d'être revus dans la PR de la grille des projets
- [x] Lint, typecheck, tests, build
- [x] Carte et modale du Portfolio vérifiées dans le navigateur

## Bilan

- Les faits ajoutés viennent du code : contraste d'au moins 7:1 pour le texte principal et secondaire (mesures du thème Minuit), App Router de Next.js
- L'année du Portfolio reste 2025, début du projet
- La capture du Portfolio est ancienne (titre avec emojis) : à refaire dans une autre PR

# Lien « Démo » pour les vidéos (21/12/2026)

Kollek et Unimap+ n'ont pas de site en ligne : leur lien « Site » ouvrait une vidéo.

- [x] Champ `links.demo` (vidéo de démo) à côté de `links.site`
- [x] `getMainLink` dans `src/lib/projects.ts` : le site, sinon la démo (« Démo », icône de lecture). Utilisé par la carte et par la modale
- [x] Kollek et Unimap+ passent de `site` à `demo`
- [x] Test : la vidéo s'affiche sous « Démo », et le site reste prioritaire si les deux existent
- [x] Lint, typecheck, 38 tests, build
- [x] Rendu vérifié : « Démo » sur les cartes de Kollek et d'Unimap+, « Site » sur les deux autres, bouton « Démo » dans la modale

## Bilan

- /simplify : `ProjectLinkItem` n'est plus exporté. /security-review : aucune vulnérabilité

# Nouvelle démo Unimap+ (21/12/2026)

L'ancienne vidéo montrait de vraies positions GPS. La nouvelle est reconstituée en Remotion sur une ville et des données fictives.

- [x] Lien `links.demo` d'Unimap+ : nouvelle vidéo Cloudinary, avec `f_auto,q_auto` comme Kollek
- [x] Vignette `public/projets/unimap.png` : écran d'ouverture de la vidéo, 1400 × 700 comme Kollek (110 Ko au lieu de 687 Ko)
- [x] Lint, typecheck, 38 tests, build
- [x] Rendu vérifié : nouvelle vignette sur la carte, bouton « Démo » vers la nouvelle vidéo (réponse 200, video/mp4)

## Bilan

- /simplify : rien à corriger. /security-review : aucune vulnérabilité

# Nouvelles captures du Portfolio (21/12/2026)

L'aperçu du Portfolio montrait encore l'ancien titre avec des emojis.

- [x] Captures du hero en 1920 × 920, une par thème, prises sur le build de production
- [x] Mêmes noms de fichiers (`portfolio-white.png`, `portfolio-black.png`), aucun code modifié
- [x] Modale vérifiée dans les deux thèmes

## Bilan

- Captures prises avec Chrome headless piloté par le protocole DevTools : le thème est posé dans le `localStorage` avant le rechargement, puis vérifié sur `data-theme`
- Fichiers de 269 Ko au lieu de 147 Ko, sans effet pour les visiteurs : `next/image` sert une version de 640 px
- /simplify : rien à examiner (diff binaire). /security-review : aucune vulnérabilité, PNG sans métadonnées

# Photo de profil en favicon (24/12/2026)

- [x] `src/app/favicon.ico` généré depuis `public/portrait.webp`, recadré sur le visage dans un cercle
- [x] Quatre tailles dans le fichier : 16, 32, 48 et 96 px
- [x] Lint, typecheck, tests, build
- [x] Icône servie vérifiée dans le navigateur

## Bilan

- Recadrage sur le visage : avec la photo entière, il serait trop petit dans un onglet
- Fichier de 31 Ko au lieu de 26 Ko. Une taille de 256 px le faisait monter à 133 Ko, elle est retirée
- /simplify et /security-review : rien à signaler (aucun code dans le diff)

# Fiche SummonerFinder et vidéo de démo (26/12/2026)

L'app a été réécrite et son accès est privé (connexion Discord). Le lien « Site » menait à une page de connexion.

- [x] Tags repris des `package.json`, des workflows et des README des deux dépôts
- [x] Résumé, points clés et année mis à jour, avertissement « non responsive » retiré du code
- [x] Vidéo Remotion de 57 s, dans `Desktop/dev/summonerfinder/demo-video/`
- [x] Miniature `public/projets/summoner-finder.png` : écran d'ouverture de la vidéo, 1400 × 700
- [x] Lint, typecheck, 38 tests, build
- [x] Lien `links.demo` à la place de `links.site`, avec l'URL Cloudinary
- [x] Rendu vérifié : carte et modale, dans les deux thèmes, sur ordinateur et mobile

## Bilan

- Captures faites sur le vrai front et le vrai back, avec une base en mémoire et des joueurs fictifs
- La première requête vers une vidéo Cloudinary en `f_auto,q_auto` peut annoncer une durée fausse (2,6 s ici), le temps que la version compressée soit prête. À la requête suivante, la durée est bonne (57,5 s)
- /simplify : deux commentaires mis à jour (`demo` dans les types, `scrim` dans `globals.css`)
- /security-review : aucune vulnérabilité, PNG sans métadonnées

# Liens de SummonerFinder.gg et du Portfolio (26/12/2026)

- [x] SummonerFinder.gg : liens « Site » et « Démo », sur la carte et dans la modale
- [x] Portfolio : lien « Site » retiré, le visiteur est déjà dessus
- [x] `getMainLinks` renvoie le site et la démo, à la place de `getMainLink` qui n'en gardait qu'un
- [x] Lint, typecheck, tests, build
- [x] Rendu vérifié sur ordinateur et sur mobile

## Bilan

- Le site de SummonerFinder.gg mène à une page de connexion (accès sur invitation). Matteo garde quand même les deux liens
- Sur mobile, le bouton « Démo » de la modale SummonerFinder.gg passe à la ligne
- /simplify : recherche de carte mise en commun dans les tests. Ignoré : liens décrits dans un tableau, peu utile pour cinq liens
- /security-review : aucune vulnérabilité

# Refonte de la section stack technique (26/12/2026)

- [x] Contenu validé avec Matteo en trois tours de questions
- [x] Trois colonnes : Interface, Serveur et données, Tests et outils
- [x] Ajout de Zod, Jest, Supertest, GitHub Actions et Claude Code. Retrait de Copilot et Expo Go
- [x] Logo et nom seulement : les projets affichés sous chaque techno ont été essayés, puis retirés à la demande de Matteo
- [x] Lint, typecheck, tests, build
- [x] Rendu vérifié dans les deux thèmes, sur ordinateur et mobile

## Bilan

- Seul `src/data/skills.ts` change : le composant et ses tests lisent les données
- Mongoose écarté : dans ces projets, il accompagne toujours MongoDB
- Supertest n'a pas de logo dans react-icons, il prend une icône d'éprouvette
- /simplify : rien à corriger. /security-review : aucune vulnérabilité

# Version anglaise du portfolio (26/12/2026)

Le GitHub est en anglais, le site n'était qu'en français. Décision de Matteo : `/` reste en français, l'anglais est sur `/en`.

- [x] Un layout racine par langue (`src/app/(fr)`, `src/app/(en)`), pages statiques, `hreflang` et canonical
- [x] Textes d'interface dans `src/i18n/dictionaries`, champs `{ fr, en }` dans `src/data`
- [x] Lien FR / EN dans la barre de navigation et le menu mobile
- [x] Vignettes anglaises d'Unimap+ et de SummonerFinder.gg, captures anglaises du Portfolio
- [x] Vidéos de démo en anglais, rendues avec `npm run render:en` dans chaque dossier `demo-video/remotion`
- [x] Lint, typecheck, tests, build, rendu vérifié à 375, 768, 1024 et 1440 px
- [x] Trois vidéos anglaises sur Cloudinary (envoyées par Matteo), adresses dans `demo.en` de `src/data/projects.ts`

## Bilan

- La page française a les mêmes textes que le site en ligne, avec le lien EN en plus
- Kollek et SummonerFinder.gg n'existent qu'en français : leurs vidéos anglaises gardent les écrans d'origine et le disent à la fin. Les écrans d'Unimap+ sont redessinés, ils sont traduits
- La page 404 est celle de Next.js. Elle suit le thème du système, faute de layout racine commun
- /simplify : lien simple au lieu de `next/link` pour changer de langue (12 Ko préchargés pour rien), `RootDocument` rangé dans `src/app`
- /security-review : aucune vulnérabilité

# Vitrine des projets (27/12/2026)

Matteo a choisi la maquette « La vitrine » : un grand visuel, quatre vignettes et les détails dessous, à la place des cartes et de la modale.

- [x] Section réécrite avec des onglets accessibles (flèches, Début, Fin), une seule structure pour mobile et ordinateur
- [x] Logos carrés pour les vignettes sur mobile et tablette, visuel du portfolio dans le thème opposé
- [x] Libellés des liens en français et en anglais, démo en premier
- [x] Modale, verrou de défilement et `tailwind-scrollbar` retirés
- [x] Lint, typecheck, tests, build
- [x] Rendu vérifié à 390, 768, 1024 et 1280 px, dans les deux thèmes et les deux langues

## Bilan

- /simplify : captures du portfolio recadrées en 2:1 (1840 × 920), vignettes qui suivent le nombre de projets, placement regroupé dans la section
- Les textes des quatre projets sont dans le HTML de la page. Avant, les points clés n'apparaissaient qu'à l'ouverture de la modale
- À partir de 768 px, la section garde la même hauteur d'un projet à l'autre
- `md:row-span-2` écrase `row-start-1` (Tailwind écrit `grid-row` en entier) : il faut répéter `md:row-start-1`. Les tests ne voient pas ce défaut, seul le navigateur le montre

# Phrase sur le visuel de Kollek (27/12/2026)

- [x] « Ta collection de mangas, tome par tome » sous le logo, et « Your manga collection, volume by volume » sur la page anglaise
- [x] Lint, tests, build, rendu vérifié dans la vitrine

## Bilan

- Phrase composée en Outfit SemiBold, noir sur crème `#FFF8E1`, comme dans l'app. Taille et position proches des visuels de SummonerFinder.gg et d'Unimap+

# Retrait des dépôts GitHub des projets (27/12/2026)

- [x] Liens front, back et code retirés des données, des types et des libellés
- [x] Tests et README mis à jour
- [x] Lint, typecheck, tests, build, rendu vérifié

## Bilan

- Restent la démo et le site. Portfolio n'avait que son dépôt : sa fiche n'a plus de bouton
- Le lien vers le profil GitHub (en-tête, pied de page) est conservé
