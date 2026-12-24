# Référence API

Références des fonctions publiques de l’écosystème DuploJS, organisées par package, namespace et domaine.

# @duplojs/lang

Cœur indépendant de la plateforme de l'écosystème DuploJS. Il enrichit JavaScript et TypeScript avec des primitives fonctionnelles, des outils de modélisation et de validation de données, et des contraintes de typage.

## [DArray](API/010-lang/10-array/index.llms.md)

Opérations immuables de lecture, transformation, sélection, réduction et modification de tableaux, avec prise en compte de leurs contraintes de typage.

## [DChrono](API/010-lang/10-chrono/index.llms.md)

Création, calcul, comparaison, sérialisation et formatage des dates, heures, durées et fuseaux horaires dans les représentations Chrono de DuploJS.

## [DCommon](API/010-lang/10-common/index.llms.md)

Fonctions générales de composition, de transformation, de contrôle de flux et de manipulation des valeurs partagées par les autres domaines DuploJS.

## [DContainer](API/010-lang/10-container/index.llms.md)

Structures de données techniques proposant des modes d'organisation, d'accès et de manipulation adaptés à différents besoins.

## [DDataStructure](API/010-lang/10-dataStructure/index.llms.md)

Construction de contrats de données validables au runtime, composables et reflétés dans les types TypeScript.

## [DEither](API/010-lang/10-either/index.llms.md)

Création, discrimination, transformation et propagation des réussites ou des échecs représentés par `Either`.

## [DGenerator](API/010-lang/10-generator/index.llms.md)

Création et composition de génératrices synchrones ou asynchrones pour produire, transformer, filtrer, réduire et consommer des séquences de valeurs.

## [DInvocation](API/010-lang/10-invocation/index.llms.md)

Primitives pour composer des traitements, orchestrer des workflows, exprimer leurs contrats et représenter la provenance des valeurs.

## [DModeling](API/010-lang/10-modeling/index.llms.md)

Construire des types métier, des entités, des objets tagués et les preuves de leurs transitions ou de leur état.

## [DNumber](API/010-lang/10-number/index.llms.md)

Prédicats et transformations fonctionnelles pour comparer, vérifier, agréger et trier des nombres tout en conservant leurs contraintes de typage.

## [DObject](API/010-lang/10-object/index.llms.md)

Fonctions fonctionnelles pour lire, discriminer, transformer, fusionner et reconstruire des objets en conservant les informations de typage utiles.

## [DPath](API/010-lang/10-path/index.llms.md)

Chemins Unix typés : déclarer des littéraux, valider et normaliser des chaînes runtime, extraire des segments, résoudre des chemins ou sélectionner des motifs glob, indépendamment du système de fichiers.

## [DPattern](API/010-lang/10-pattern/index.llms.md)

Sélectionner et traiter les variantes d’une union par identité, valeur littérale, motif structurel ou predicate, avec couverture exhaustive ou branche de repli.

## [DPrinter](API/010-lang/10-printer/index.llms.md)

Fonctions et constantes pour assembler du texte, formater des lignes et paragraphes, ajouter une indentation ou des styles ANSI.

## [DString](API/010-lang/10-string/index.llms.md)

Fonctions de manipulation, recherche, validation et transformation des chaînes de caractères, avec des formes curifiées et des contraintes de typage lorsque l'API peut les établir.

## [DTuple](API/010-lang/10-tuple/index.llms.md)

Manipulation et typage des tuples : convertir les garanties de cardinalité en positions typées, puis transformer leurs éléments en conservant leur forme.

# @duplojs/server

Abstractions portables des capacités serveur : fichiers, environnement, processus et commandes CLI. Il relie les primitives de DuploJS aux interactions avec le système.

## [DSFile](API/020-server/10-file/index.llms.md)

Lire et modifier les ressources du système de fichiers, leurs chemins et leurs métadonnées.

## [DSCommon](API/020-server/20-common/index.llms.md)

Accéder à la configuration, aux arguments et aux capacités du processus.

## [DSDataStructure](API/020-server/30-dataStructure/index.llms.md)

Décoder et valider les interfaces de fichiers et dossiers avec les contraintes serveur.

## [DSCommand](API/020-server/40-command/index.llms.md)

Déclarer et exécuter des commandes CLI et leurs entrées typées.

## [Path](API/020-server/50-path/index.llms.md)

Normaliser les chemins issus de la plateforme et convertir les chemins DuploJS pour les API système.

# @duplojs/http

Outils typés pour simplifier les applications et clients HTTP avec les primitives DuploJS. Ils placent HTTP dans son rôle de transport afin de laisser l'application se concentrer sur le métier.

## [Hub](API/030-http/10-hub/index.llms.md)

Création et configuration du Hub qui assemble les routes, les plugins et les hooks d'une application HTTP avant son démarrage par un connecteur.

## [Route](API/030-http/20-route/index.llms.md)

Déclaration des routes HTTP, composition de leurs steps et configuration de la lecture du body.

## [Checker](API/030-http/30-checker/index.llms.md)

Créer des checkers aux résultats identifiés, les utiliser dans un flux HTTP et partager leur interprétation avec un preset.

## [Process](API/030-http/40-process/index.llms.md)

Créer et composer des séquences réutilisables de steps, configurables par options, et exporter leurs données vers une route ou un autre process.

## [Preflight](API/030-http/50-preflight/index.llms.md)

Préparer des builders de routes réutilisables avec des process, leurs données importées et des configurations communes de hooks et metadata.

## [Hooks](API/030-http/60-hooks/index.llms.md)

Les hooks du Hub interviennent dans la construction et le cycle de vie du serveur ; les hooks de route accompagnent le traitement d'une requête et de sa réponse.

## [JSON codecs](API/030-http/70-json-codecs/index.llms.md)

Créer, assembler et configurer les JSON codecs.

## [Client](API/030-http/80-client/index.llms.md)

Construire un client typé et gérer les échanges avec le serveur.

## [Connecteurs](API/030-http/90-connectors/index.llms.md)

Démarrer une application HTTP sur une plateforme avec le connecteur adapté.

## [Plugins](API/030-http/100-plugins/index.llms.md)

Générer des contrats, ajouter des fonctionnalités HTTP et créer des plugins pour le Hub.

# @duplojs/json-web-token

Gestion typée des JSON Web Tokens à partir de politiques réutilisables, avec signature et chiffrement facultatif.

## [TokenHandler](API/040-json-web-token/10-tokenHandler/index.llms.md)

Définir une politique et créer, décoder ou vérifier les tokens associés.

## [Signer](API/040-json-web-token/20-signer/index.llms.md)

Configurer la signature et la vérification cryptographiques.

## [Cipher](API/040-json-web-token/30-cipher/index.llms.md)

Configurer le chiffrement et le déchiffrement facultatifs des tokens.

## [Utilitaires JWT](API/040-json-web-token/40-utils/index.llms.md)

Manipuler les encodages et les primitives cryptographiques publiques.

# @duplojs/form

Construction de formulaires Vue typés à partir de champs, de layouts et de validations composables, avec des composants et des rendus personnalisables.

## Form pour Vue

Fabriques de formulaires, de champs et de templates pour l'intégration Vue.

### [Construction de formulaires](API/050-form/10-vue/10-construction/index.llms.md)

Fabriques de formulaires, de champs et de templates.

### [Layouts](API/050-form/10-vue/20-layouts/index.llms.md)

Composition des champs et ajout de structure, validation, contrôle de flux et slots.

### [Design system](API/050-form/10-vue/30-designSystem/index.llms.md)

Composants et inputs prêts à l'emploi pour construire les formulaires et les commandes des templates Grid.

# @duplojs/playwright

Organisation des tests de bout en bout Playwright en sites, pages et composants, avec des actions et assertions réutilisables.

## [Construction](API/060-playwright/10-construction/index.llms.md)

Fabriques de sites, pages, composants, interactions et wrappers de parcours.

## [Actions](API/060-playwright/20-actions/index.llms.md)

Interactions avec les éléments nommés des pages et composants.

## [Assertions](API/060-playwright/30-assertions/index.llms.md)

Vérifications de l’état des éléments nommés des pages et composants.

# @duplojs/tools

Outils de développement et de génération autour de TypeScript et des structures de données DuploJS, notamment pour produire des représentations TypeScript et JSON Schema.

# @duplojs/code-config

Configurations et règles partagées pour les outils de développement, notamment TypeScript, Oxlint et Commitlint.

# @duplojs/eslint

Configurations et règles ESLint partagées pour les projets TypeScript et Vue, avec une commande dédiée.

# [@duplojs/agents-kit](API/100-agents-kit/index.llms.md)

Skills et documentation destinés aux agents travaillant avec DuploJS, accompagnés de commandes pour installer les skills et préparer les instructions d'un projet.

# [@duplojs/create](API/110-create/index.llms.md)

CLI destiné à créer le template de base d'un projet TypeScript utilisant DuploJS et son écosystème.
