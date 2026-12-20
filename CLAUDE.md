### 1. Mode plan par défaut
- Passer en mode plan pour TOUTE tâche non triviale (3 étapes ou plus, ou décisions d'architecture)
- Si quelque chose déraille, STOP et re-planifier immédiatement — ne pas continuer à forcer
- Utiliser le mode plan aussi pour les étapes de vérification, pas seulement pour construire
- Rédiger des spécifications détaillées en amont pour réduire l'ambiguïté

### 2. Stratégie des sous-agents
- Utiliser largement les sous-agents pour garder la fenêtre de contexte principale propre
- Déléguer la recherche, l'exploration et l'analyse en parallèle aux sous-agents
- Pour les problèmes complexes, y consacrer plus de puissance de calcul via des sous-agents
- Une tâche par sous-agent pour une exécution ciblée

### 3. Boucle d'auto-amélioration
- Après TOUTE correction de l'utilisateur : mettre à jour `tasks/lessons.md` avec le schéma en cause
- Écrire pour soi-même des règles qui empêchent de refaire la même erreur
- Itérer sans relâche sur ces leçons jusqu'à ce que le taux d'erreur baisse
- Relire `tasks/lessons.md` au début de chaque session

### 4. Vérifier avant de terminer
- Ne jamais marquer une tâche comme terminée sans avoir prouvé qu'elle fonctionne
- Comparer le comportement entre main et tes modifications quand c'est pertinent
- Se demander : « Est-ce qu'un staff engineer validerait ça ? »
- Lancer les tests, vérifier les logs, démontrer que c'est correct

### 5. Exiger l'élégance (avec mesure)
- Pour les changements non triviaux : faire une pause et se demander « y a-t-il une façon plus élégante ? »
- Si un correctif semble bricolé : « Avec tout ce que je sais maintenant, implémenter la solution élégante »
- Ne pas le faire pour les correctifs simples et évidents — ne pas sur-concevoir
- Remettre en question son propre travail avant de le présenter

### 6. Correction de bugs en autonomie
- Face à un rapport de bug : le corriger, tout simplement. Ne pas demander qu'on te tienne la main
- Identifier les logs, erreurs et tests en échec — puis les résoudre
- Aucun changement de contexte requis de la part de l'utilisateur
- Aller corriger les tests CI en échec sans qu'on te dise comment

## Gestion des tâches

1. **Planifier d'abord** : écrire le plan dans `tasks/todo.md` avec des éléments à cocher
2. **Valider le plan** : faire un point avant de commencer l'implémentation
3. **Worktree** : toujours travail en session différente, chaque fonctionnalité doit être séparée. Et donc créer un worktree pour ne pas interférer avec d'autres sessions.
4. **Suivre l'avancement** : cocher les éléments au fur et à mesure
5. **Expliquer les changements** : résumé de haut niveau à chaque étape
6. **Documenter les résultats** : ajouter une section de bilan dans `tasks/todo.md`

## Règles
- Commence chaque réponse par mon prénom.
- Crée l'architecture optimale selon les normes d'un projet d'application web.
- Lorsque tu push et que tu fais les PR, donne toujours un titre clair et une description en liste à puces concise, toujours en français. Une fois les PR fusionnées, supprime la branche temporaire et repasse automatiquement sur main.
- Avant chaque commit, sans exception : lancer /simplify puis /security-review sur les changements, depuis le dépôt concerné.
- Toujours tester l'app avant de pousser ou d'ouvrir une PR.

## Stack technique
- Frontend : Next.js (App Router) / React / TypeScript / Tailwind CSS (versions : voir `package.json`)
- Design UI / UX : Figma
- Tests : Jest + Testing Library
- Dépendances : yarn
- Documentation : toujours consulter Context7 avant d'écrire du code, de la configuration ou des commandes qui utilisent une bibliothèque, en passant la version indiquée dans le `package.json` à la racine. Si Context7 est indisponible, consulter la doc officielle de la version installée. Ne jamais y envoyer de secrets ni de code du projet.
