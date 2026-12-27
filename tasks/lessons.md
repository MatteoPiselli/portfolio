# Leçons

## Documentation des bibliothèques
- **Context7 peut renvoyer la doc d'une version majeure précédente.** Pour @tsparticles/react, il a donné l'API v3 (`initParticlesEngine`), alors que la v4 installée utilise `ParticlesProvider`.
  Règle : après une montée de version majeure, vérifier les types installés (`node_modules/<paquet>/*.d.ts`) avant d'écrire le code, et lancer `yarn typecheck` tout de suite.
- **Le typecheck ne suffit pas quand le type a une signature d'index.** tsParticles v4 a `[name: string]: unknown` dans `IParticlesOptions` : `particles.color` (API v3) passait sans erreur mais était ignoré, et les particules restaient blanches (`#fff`) dans les deux thèmes. En v4, la couleur va dans `particles.paint.color`.
  Règle : pour une option de bibliothèque, vérifier la valeur effective à l'exécution (ici `tsParticles.items[0].actualOptions`), pas seulement la compilation.

## Next.js App Router
- Un composant serveur (ex. `layout.tsx`) ne peut pas importer de valeurs depuis un module `"use client"` : il reçoit des références client, pas les valeurs.
  Règle : les constantes partagées vont dans `src/lib/` (sans `"use client"`), et les hooks les importent.

## Environnement
- La machine a Node 22.14 : ESLint 10 exige Node ≥ 22.18 et refuse de s'installer.
  Règle : vérifier le champ `engines` des dépendances avant une montée de version majeure.
- Un nouveau worktree n'a ni `node_modules` ni `.env.local` (ignoré par git) : la page plante (Formspree sans ID, erreur 500).
  Règle : dans un worktree, lancer `yarn install --frozen-lockfile` et copier `.env.local` depuis le dépôt principal avant de démarrer le serveur. Le port 3001 peut déjà être pris par une autre session.
- `preview_start` lance la configuration de `.claude/launch.json` depuis le dépôt principal, même quand la session travaille dans un worktree : l'aperçu montrait l'ancienne version.
  Règle : pour prévisualiser un worktree, ajouter temporairement une configuration `yarn --cwd .claude/worktrees/<nom> next dev -p 3002`, puis restaurer `launch.json` avec `git checkout` après les tests. Toujours vérifier un texte modifié dans la page avant de juger le rendu.
- `preview_start` lit le `.claude/launch.json` du dépôt principal, pas celui du worktree. Si le port 3001 est pris, la page servie est celle de `main`, sans aucune erreur.
  Règle : vérifier qu'un changement visible apparaît bien (ex. un titre nouveau) avant de juger le rendu. Pour un worktree, ajouter une config temporaire `yarn --cwd <worktree> next dev -p 3002` au launch.json principal, puis la retirer dès le serveur lancé.
- L'arrêt du serveur `next start` lancé depuis un worktree a échoué sans que je le voie : le dossier est resté verrouillé et n'a pas pu être supprimé après la fusion.
  Règle : après tout processus lancé en arrière-plan (serveur, watcher), vérifier son arrêt par l'effet réel (port libre, processus absent), pas par le code de sortie. Ne supprimer un worktree qu'après cette vérification. Sous Windows, passer ces commandes par l'outil PowerShell.

## Images
- J'ai réglé `sizes` du portrait sur la largeur de son cadre (384 px). La photo est carrée dans un cadre 4:5 avec `object-cover` : elle est rendue à la hauteur du cadre (478 px). Next servait une image de 384 px agrandie, donc floue.
  Règle : avec `object-cover` et un ratio d'image différent du cadre, `sizes` doit décrire la taille de l'image rendue, pas celle du cadre. Vérifier dans le navigateur que la largeur de `currentSrc` est au moins égale à la plus grande dimension affichée × `devicePixelRatio`.

## Section stack technique
- J'avais recommandé d'afficher les projets sous chaque techno. Matteo l'a accepté sur description, puis l'a fait retirer après avoir vu le rendu.
  Règle : dans cette section, le logo et le nom suffisent. Pour un choix visuel, montrer un rendu avant de développer les données et les tests.

## Vérification visuelle
- Après une modification à chaud, une mesure de mise en page (`scrollWidth`…) peut être périmée.
  Règle : recharger la page avant de conclure, et échantillonner plusieurs fois s'il y a des animations (un élément qui tourne change de boîte englobante).

## Communication
- Matteo veut **toutes** les réponses en français, y compris les rapports de skills (/security-review, /simplify) et les récapitulatifs, même quand le prompt du skill est en anglais.
  Règle : toujours écrire en français et commencer chaque réponse par « Matteo ».
- Matteo ne veut aucun tic d'écriture IA dans les textes que j'écris pour lui (site, PR, commits, messages). Référence : la page Wikipédia « Signs of AI writing ».
  Règle : pas d'énumération en trois temps, pas de « pas seulement X mais Y », pas de participe en -ant qui commente l'importance, pas de vocabulaire gonflé ni d'attribution vague, des verbes simples (« est », « a ») plutôt que « sert de », pas de gras ni de listes à intertitres en ligne, pas d'emoji, pas de tiret cadratin, apostrophes droites, casse de phrase dans les titres.

## Git et PR
- J'ai poussé un commit sur une branche dont la PR venait d'être fusionnée : le commit n'arrivait plus dans `main`.
  Règle : vérifier l'état de la PR (`gh pr view --json state`) dans une commande séparée, *avant* de committer ou pousser. Si elle est fusionnée, repartir d'une nouvelle branche créée depuis `origin/main`.

## Visuels de projets
- J'ai posé le logo de Kollek sur un fond blanc neutre : Matteo l'a refusé, le fond ne correspondait pas au thème de l'app.
  Règle : l'aperçu d'un projet reprend le design system du projet (couleurs de fond, encre, règles du mode sombre), lu dans ses tokens. Pour Kollek, Matteo préfère la version claire de l'app dans les deux thèmes du portfolio : demander avant de faire une variante sombre.

## Liens des projets
- En ajoutant la démo de SummonerFinder.gg, le lien du site a été retiré parce qu'il mène à une page de connexion. Matteo voulait garder les deux.
  Règle : ajouter un lien ne retire pas l'existant. Si un lien semble inutile, le signaler à Matteo et attendre sa réponse.

## Profil GitHub
- J'ai proposé le README du profil en français pour l'accorder au portfolio. Matteo a rappelé que la communauté GitHub lit surtout l'anglais.
  Règle : la langue d'un texte public suit ses lecteurs. Le README du profil GitHub s'écrit en anglais ; les réponses à Matteo et les PR restent en français.
- Matteo a demandé un emoji devant chaque titre de section et de projet de ce README.
  Règle : exception à « pas d'emoji », limitée aux titres du README du profil.

## Périmètre d'une fonctionnalité
- Pour la version anglaise, j'avais mis les vidéos de démo et les captures hors périmètre dans le plan. Matteo a demandé de les faire aussi.
  Règle : traduire le site, c'est traduire tout ce que le visiteur voit, images et vidéos comprises. Si une partie semble coûteuse, poser la question avant de l'exclure du plan.

## Section projets
- Sur quatre maquettes (tranches, index, couches, affiches), Matteo n'a gardé que les tranches et a demandé d'autres modèles accordés professionnellement au portfolio.
  Règle : pour cette section, montrer les quatre projets d'un coup d'œil et ouvrir les détails sur place. Partir des composants du site (panneau `bg-card`, filets `line`, boutons, étiquettes) et réserver les couleurs de marque à de petites surfaces.
