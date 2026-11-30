# Thème documentaire DuploJS — API et Guide

Ce document présente le thème documentaire et les choix retenus pour son prototype API et Guide.

## Périmètre et décisions

Le thème étend le thème natif VitePress pour les références API et le Guide. Le portail API présente les six packages prioritaires ; Lang, String et Either servent à éprouver des sommaires de complexité différente. Les autres packages disposent d'une introduction minimale. Le Guide comporte deux pages courtes pour vérifier le layout commun. La page existante `split` conserve son contenu technique.

La direction graphique est conservée : grille continue pour les packages, panneaux de 248 et 208 px, barre de commandes sous la navbar et titres Markdown `h3` pour les entrées de sommaire. Le sélecteur de package est propre à l'API ; le Guide dispose d'une seule navigation globale. Le rendu sombre est fonctionnel, mais n'a pas fait l'objet d'une direction artistique aussi approfondie que le rendu clair.

## Références et enseignements

- Le [thème VoidZero sur npm](https://www.npmjs.com/package/@voidzero-dev/vitepress-theme) est indiqué `UNLICENSED` dans les métadonnées indexées. Sa documentation décrit une extension de configuration, des variantes par projet, des styles communs et des surcharges de marque ; sa liste de dépendances comprend notamment Tailwind, VueUse, Reka UI et DocSearch. Le thème local reprend l'idée d'une base commune et de variantes configurables, sans installer ce package ni reprendre ses sources ou ses styles.
- Les sites [Vitest](https://vitest.dev/api/assert-type.html), [Vite](https://vite.dev/), [Rolldown](https://rolldown.rs/), [Oxc](https://oxc.rs/), [VoidZero](https://voidzero.dev/), [Effect](https://effect.website/docs/) et [Elysia](https://elysiajs.com/) ont servi de références de densité, de hiérarchie et de langage documentaire. Les configurations publiques de [Vite](https://github.com/vitejs/vite/blob/main/docs/.vitepress/config.ts), [Vitest](https://github.com/vitest-dev/vitest/blob/main/docs/.vitepress/config.ts) et [Rolldown](https://github.com/rolldown/rolldown/blob/main/docs/.vitepress/config.ts) ont également été consultées.
- Les sources locales de `duplojs/discover` confirment l'usage d'Inter et de jaunes proches de `#FFD73F`, `#EBC32B` et `#FFEB53`, ainsi que la mascotte en brique. Le logo existant d'Ecosystem a été conservé. Les index français locaux de `duplojs/utils` ont servi de référence pour les catégories, les descriptions et la liberté éditoriale d'Either, sans être utilisés comme preuve des contrats actuels.
- La [documentation VitePress sur l'extension du thème](https://vitepress.dev/guide/extending-default-theme), la [configuration des sidebars](https://vitepress.dev/reference/default-theme-sidebar), les métadonnées et les sources installées de VitePress `2.0.0-alpha.20` ont guidé l'usage des slots et des composants natifs. Les listes d'API AgentKit et les déclarations de `docs/libs/v1/` ont été confrontées pour les fonctions présentées.

L'accès direct à certaines pages GitHub et au registre npm a échoué dans l'environnement de recherche. Les descriptions et métadonnées npm indexées étaient accessibles, mais aucun dépôt source public du thème VoidZero n'a pu être identifié avec certitude. Les anciennes sources Discover et Utils ont été consultées dans leurs copies locales. Les styles calculés des sites externes n'ont pas pu être mesurés dans un navigateur ; les dimensions retenues ont été mesurées sur le prototype local.

## Organisation et conventions

- `index.ts` étend `DefaultTheme`, enregistre le portail et conserve Twoslash et les icônes de groupes de code.
- `DuploLayout.vue` utilise les slots officiels pour le fil d'Ariane, le sélecteur et les commandes de lecture. Les sidebars, l'outline, les ancres, la recherche, la navbar et les liens précédent/suivant restent ceux de VitePress. Les sélecteurs dépendant de sa structure interne sont regroupés dans `styles/layout.css` et `styles/navigation.css`.
- `components/ApiPackageGrid.vue`, `PackageSwitcher.vue` et `DocBreadcrumb.vue` portent respectivement la grille, le changement de package et la navigation hiérarchique commune à l'API et au Guide. `composables/useDuploNavigation.ts` réutilise la résolution de route existante. `panelPreferences.ts` contient les transitions et la validation des préférences.
- `styles/tokens.css` centralise les couleurs et les dimensions. `layout.css`, `navigation.css`, `markdown.css` et `portal.css` séparent les responsabilités. Le texte utilise Inter fourni par VitePress ; le code utilise une pile monospace système. La palette claire associe `#FFFFFF`, `#FAFAF8`, `#F4F4F0`, `#E0E0DC`, `#171717` et le jaune `#FFD43B`, avec un lien plus foncé pour la lisibilité. Les variables sémantiques ont des équivalents sombres.
- `navigation/` contient les types partagés, les versions et la résolution de routes. Les sidebars et packages français v1 sont définis directement dans `locales/fr/v1.ts` ; les libellés propres au français sont dans `locales/fr/index.ts`. Les fonctions de navbar dans cette configuration sont autonomes, car VitePress les sérialise pour le rendu statique. Les packages restent indexés par version. Le Markdown garde les descriptions et leur ordre éditorial. Une nouvelle version déclare ses propres données et routes.

Les pages documentaires ordinaires utilisent `layout: doc` implicite, des titres et des liens Markdown, ainsi que les métadonnées VitePress habituelles. `docs-layout-api-index` active la présentation des sommaires ; les pages individuelles conservent `docs-layout-api`. Seul le portail utilise le composant `ApiPackageGrid`, car sa grille demande une structure interactive spécifique. Les descriptions d'API ne sont pas stockées dans un gros objet de configuration.

Les fichiers touchés sont regroupés dans `docs/` : configuration VitePress et locale française, navigation, thème et styles, portail et index API, ainsi que les deux pages de démonstration du Guide. `package.json`, `tsconfig.json`, `tsconfig.test.json`, `vitest.config.ts` et `tests/` fournissent la validation ciblée. L'ancienne feuille `theme/style.css` a été remplacée par les feuilles du dossier `styles/`. Aucune dépendance n'a été ajoutée ; Vitest et son outil de couverture sont déjà fournis à la racine du monorepo.

## Navigation et préférences

Les sidebars natives sont sélectionnées par préfixe de route : une par package pour l'API et une sidebar globale pour le Guide. Les groupes sont fermés par défaut ; VitePress ouvre le groupe contenant la page active, puis laisse le lecteur le fermer. Leurs listes utilisent une courte transition CSS et respectent la préférence de mouvement réduit. Le chevron décoratif du sélecteur de package est dessiné en CSS et ne fait pas partie du texte sélectionné. Le fil d'Ariane dérive du chemin documentaire et permet de remonter aux pages parentes existantes. La navigation séquentielle utilise les métadonnées `prev` et `next` natives.

Le sélecteur de package utilise une transition d'ouverture lorsque le navigateur prend en charge l'animation des dimensions intrinsèques ; il reste utilisable sans cette prise en charge. Le sélecteur de version construit ses liens à partir du chemin documentaire courant et applique le chemin de base VitePress.

Sur desktop, les commandes masquent indépendamment les panneaux en supprimant leur espace de layout. Le mode lecture ferme les deux et restaure ensuite la disposition précédente. Les préférences sont enregistrées dans `localStorage` après montage, validées à la lecture et restent facultatives si le stockage est indisponible. Les contrôles ne créent pas de panneau absent de la page. En dessous du breakpoint de l'outline desktop, la navigation locale native reste disponible ; sur mobile, la sidebar native conserve son fonctionnement.

La validation des liens morts est temporairement désactivée globalement avec `ignoreDeadLinks: true`, pendant la construction des sommaires. Elle devra être réactivée lorsque les pages documentaires auront été rédigées. Le plugin `vitepress-plugin-llms` continue de signaler les liens de sidebar sans fichier correspondant ; aucun registre parallèle de ces liens n'est maintenu.

## Validation et limites

- `pnpm --filter docs build` : réussi avec la validation des liens morts désactivée ; le plugin LLM signale les liens sans page de String et Either.
- `pnpm --filter docs test:types` et `pnpm --filter docs exec vue-tsc -p tsconfig.test.json --noEmit` : réussis.
- `pnpm --filter docs test:lint` : réussi.
- `pnpm --filter docs test:ut` : neuf tests réussis pour les préférences de panneaux et la navigation ; couverture de 100 % du module de préférences.
- Revue Chromium locale à 1280, 1440 et 1920 px : quatre dispositions, récupération de largeur, retour du mode lecture et persistance vérifiés. À 1440 px, la zone centrale mesure 936 px avec les deux panneaux, 1144 px sans outline, 1184 px sans sidebar et 1392 px sans les deux. Un contrôle supplémentaire à 1100 px et une ouverture/fermeture de la sidebar mobile à 390 px ont été réalisés.
- Portail, pages Lang/String/Either/split et Guide, changement de package, sidebar active, transitions, sélection du texte, breadcrumb, ancres, précédent/suivant, mode sombre, clavier, absence de débordement global et ouverture d'une infobulle Twoslash ont été vérifiés. Les tests de navigation couvrent aussi des chemins simulés pour d'autres langues et versions ; les contenus correspondants n'existent pas dans le dépôt.
- Un serveur local avec le chemin de base `/preview/` a permis de vérifier les liens de navbar, de portail, du fil d'Ariane et du sélecteur de version, y compris une ancre.

L'intégration préexistante `@shikijs/vitepress-twoslash` 4.5.0 émet `Failed to patch FloatingVue` avec `floating-vue` 5.4.0 : le correctif interne de l'extension cherche une ancienne structure de composant. Les infobulles testées s'ouvrent, mais la suppression de ce message et le comportement de sélection par glissement doivent être revus avec une combinaison de versions compatible. Les fenêtres Twoslash de l'exemple existant doivent aussi être contrôlées lors de toute modification de sa mise en page ; son fichier a été préservé.

Le build local régénère les caches Twoslash à partir de tous les exemples et instantanés. Les caches préexistants sont préservés pendant les validations.

La conservation des groupes ouverts et du défilement de la sidebar dépend du comportement natif de VitePress ; aucune persistance supplémentaire n'est garantie après rechargement. Les liens vers les fonctions annoncées retournent une page absente tant que ces pages ne sont pas rédigées. Les captures de la revue ont été produites localement et ne sont pas des ressources du site.

## Suite à valider

Éprouver la navigation sur des arborescences plus volumineuses et un autre package. Vérifier la compatibilité des futures versions de VitePress avec les sélecteurs de layout localisés, et réaliser un audit d'accessibilité complet avant généralisation.

Après validation du prototype, adapter le skill `api-documentation` : documenter le portail et les sidebars par contexte, les classes et la profondeur d'outline retenues, ainsi que les règles de navigation `prev`/`next`. Ses exigences de vérification des contrats, des exemples et de Twoslash restent applicables.
