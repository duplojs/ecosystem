# @duplojs/create

Package public du CLI de création de projets DuploJS.

Consulter les consignes et les skills de la racine avant toute intervention.

## Organisation

* `scripts/bin/index.ts` : déclaration directe de `DSCommand.exec` pour le binaire `create-duplojs`. Son sujet `directory` est un dossier facultatif, décodé par `DSDataStructure.folder()`. Sans sujet, la destination est `duplojs-project` ; `.` vise le dossier courant ; un chemin relatif ou absolu vise cet emplacement. Le nom du package est dérivé du nom du dossier et normalisé.
* `scripts/normalizePackageName.ts` : normalisation du nom en minuscules, remplacement des groupes de caractères non alphanumériques par un tiret et retrait des tirets aux extrémités. Le résultat est validé par le NewType `PackageName`, requis par les templates. Un résultat vide est refusé via un `Either`.
* `scripts/generateProject.ts` : orchestration du rendu et de l'écriture du projet.
* `rolldown.config.ts` : build ESM du CLI dans `dist/bin/index.mjs`.
* `.commands/build.sh` : build et attribution du droit d'exécution au binaire.
* `.commands/test-types.sh` : vérification des contextes Config, Test et Lib, comme dans les autres packages.
* `.commands/test-types-target.sh` : vérification ciblée avec `tscw` et `tsconfig.test.json`.
* `.commands/test-lint.sh` : exécution d'Oxlint et transmission des arguments.
* `vitest.config.ts` : configuration des tests unitaires et d'intégration.

Le build génère également les déclarations TypeScript. `tsconfig.lib.json` vérifie les tests contre ces déclarations.

Le package est un CLI et n'expose pas d'API de bibliothèque.

## Templates

* `scripts/templates/` contient uniquement les fonctions TypeScript qui produisent le contenu des fichiers du projet, et leur index. Elles sont compilées dans le `dist` et ne sont pas exposées comme API publique du package.
* `scripts/render/` regroupe les entrées, la préparation des variables et l’orchestration du rendu.
* `scripts/render/entries.ts` définit les entrées à deux propriétés : `from`, la fonction importée depuis le fichier template, et `to`, le chemin relatif dans le projet généré. L'architecture cible dépend de ces entrées.
* `scripts/render/variables.ts` fournit les variables communes. À chaque génération, `createRequire(import.meta.url).resolve("@duplojs/create/package.json")` résout le manifeste du package installé par son nom, puis sa lecture fournit la version publiée. Ne pas importer statiquement ce JSON ni injecter sa version au build : les métadonnées de publication peuvent changer après le build.

La résolution du manifeste ne dépend ni du dossier de lancement ni de l’arborescence du build. Ne pas reconstruire son chemin avec `../` depuis le module compilé.

Employer les template literals TypeScript ou `JSON.stringify` pour produire le contenu. Le template du `package.json` utilise `duplojsVersion` pour toutes ses dépendances DuploJS, sans plage de versions.

Le CLI crée la destination et ses répertoires parents si nécessaire, puis vérifie que le dossier est vide avant d'écrire les templates. Une destination non vide est refusée avec un message imprimé et un code de sortie `1`. L'option `--force` permet d'y écrire : les fichiers de mêmes noms sont remplacés, les autres fichiers sont conservés.

Les fonctions propagent les erreurs prévisibles dans des `Either`, avec leur information et leur cause. Les `rightPipe`/`rightAsyncPipe` et les parcours interrompus au premier `Left` empêchent les opérations suivantes. La décision d'afficher l'erreur et de quitter appartient au bin ; ne pas ajouter de `throw` ou de `OrThrow` dans ces fonctions.

## Tests

Conserver un fichier de test par fichier d'implémentation, avec une arborescence `tests/` isomorphe à `scripts/`. Les tests des templates et du rendu utilisent respectivement les barrels internes `@scripts/templates` et `@scripts/render`, sans les exposer depuis l’index principal.

Le test `integrations/generate.test.ts` lance le CLI compilé dans un unique dossier `integrations/output/`, ignoré par Git. Les snapshots Vitest sont versionnés dans `integrations/__snapshots__/`. Le projet reste disponible après les tests ; le prochain lancement nettoie uniquement ce dossier avant de le régénérer, même s'il est absent au départ.

Le test parcourt récursivement les fichiers générés, y compris les fichiers cachés, puis compare la liste des chemins relatifs et le contenu de chaque fichier à des snapshots distincts. Un ajout, une suppression ou une modification de fichier doit faire échouer le test jusqu'à une mise à jour explicite des snapshots avec `--update`. Le typage et le lint utilisent les scripts du `package.json` généré, son `tsconfig.json` et son `oxlint.config.ts`. Deux tests introduisent temporairement une erreur de type et une erreur d'indentation pour vérifier que ces contrôles les détectent, puis restaurent les contenus.

Utiliser les primitives publiques de `@duplojs/server` pour les commandes et les opérations système, et celles de `@duplojs/lang` pour la manipulation de données, en déclarant les dépendances nécessaires lors de leur introduction.
