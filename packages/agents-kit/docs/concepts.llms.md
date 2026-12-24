# Fondamentaux.

## Contraintes de typage

Garanties sur les valeurs : acquisition, composition, propagation, compatibilité statique et contraintes personnalisées.

### Acquisition des contraintes.

Vérification runtime et narrowing vers un type contraint.
 
```ts
import * as DNumber from "@duplojs/lang/number";

// Une contrainte existe uniquement dans le typage : elle ne modifie ni ne valide la valeur.
// L’intersection compose ici deux garanties établies par les predicates.
type Age = number & DNumber.Integer & DNumber.Positive;

// @ts-expect-error Le littéral seul ne porte pas les contraintes attendues.
const age: Age = 12;

// Chaque vérification réussie enrichit le type sans changer la valeur runtime.
const maybeAge = 12;
if (
	DNumber.isInteger(maybeAge)
	&& DNumber.isPositive(maybeAge)
) {
	const age: Age = maybeAge;
}
```

### [Composition des contraintes fournies.](concepts/01-fundamental/01-constraint/10-built-in-constraint.ts)

Réutilisation et composition des contraintes disponibles dans les domaines.
 
### [Manipulation des valeurs contraintes.](concepts/01-fundamental/01-constraint/20-manipulation.ts)

Exploitation des contraintes par les fonctions DuploJS pour simplifier la manipulation des valeurs.
 
### [Compatibilité statique des contraintes.](concepts/01-fundamental/01-constraint/30-cast.ts)

Cast par implication, valeurs littérales et inférence en contexte générique.
 
### [Contraintes personnalisées.](concepts/01-fundamental/01-constraint/40-custom-constraint.ts)

Déclaration, predicate de validation et extension des règles de cast.
 
## Currification

Composition des transformations de données avec les fonctions DuploJS : pipes, callbacks et traitements asynchrones.

### Currification et composition avec pipe.

Configurer les opérations avant de recevoir la donnée et enchaîner ses transformations.
 
```ts
import * as DCommon from "@duplojs/lang/common";
import * as DArray from "@duplojs/lang/array";
import * as DString from "@duplojs/lang/string";

// Forme directe : donnée puis configuration.
const directTags = DString.split("a,b", ",");

// Forme curifiée : configuration dans le pipe, donnée transmise par celui-ci.
const pipedTags = DCommon.pipe(
	"a,b",
	DString.split(","),
);

/*
Si la fonction retournée n'a pas ses propres génériques, la configuration fixe ses types,
même si la surcharge extérieure est générique.
L'écrire dans pipe/asyncPipe fournit le contexte d'inférence ; une variable préparée
ne le récupère pas ensuite. Ne pas compenser avec génériques, annotations ou casts.
*/
const normalizedTags = DCommon.pipe(
	" TypeScript, DuploJS, Functional " as const,
	// Configure le séparateur ; pipe fournit ensuite la chaîne.
	DString.split(","),
	// Configure la transformation ; pipe fournit le tableau.
	DArray.map(DString.trim),
	DArray.filter(DString.isNotEmpty),
	DArray.map(DString.toLowerCase),
);
type _CheckNormalizedTags = DCommon.ExpectType<
	typeof normalizedTags,
	readonly (Lowercase<string> & DString.MinCharacters<1>)[] & DArray.MaxElements<3>,
	"strict"
>;
// Résultat : ["typescript", "duplojs", "functional"].
// Chaque étape reçoit la sortie précédente ; les types suivent ces transformations.
// On peut ajouter, retirer ou réordonner les étapes sans restructurer le traitement.

// Privilégier les fonctions DuploJS et pipe pour plusieurs transformations, ou un traitement amené à évoluer.
// Un argument par ligne, même avec une seule étape ; voir aussi 30-async-pipe.ts.
```

### [Réutilisation des fonctions de l’écosystème dans les pipes.](concepts/01-fundamental/02-currying/10-built-in-function.ts)

Composer les opérations fournies, sous forme curifiée ou directement compatible avec pipe.
 
### [Composition dans une callback.](concepts/01-fundamental/02-currying/20-inner-pipe.ts)

Enchaîner des transformations lorsque la fonction appelante attend une fonction.
 
### [Composition de traitements asynchrones.](concepts/01-fundamental/02-currying/30-async-pipe.ts)

Enchaîner des étapes synchrones et asynchrones dans un pipe ou une callback.
 
## Either

Résultats et états contextualisés : représentation, discrimination, traitement exhaustif, propagation des échecs et adaptation des contrats.

### Représentation des résultats avec Either.

Statuts Right et Left, information contextuelle et valeur associée.
 
```ts
import * as DEither from "@duplojs/lang/either";

// Un résultat porte un statut, une information qui identifie le cas et une valeur.
const result = DEither.right("user-found", { name: "Alice" });
const missing = DEither.left("user-not-found");

/*
Les variantes fournies reposent sur Right (Success, Some, Result, Ok) ou Left
(Fail, Error, None).
Result décrit un état contextualisé sans décider s’il constitue un succès ou un échec.
Un contrat exprime les résultats possibles par une union, avec des informations
personnalisées ou des variantes fournies.
Dès qu'une branche d'une fonction renvoie un Right ou un Left, toutes ses
branches renvoient un Either. Envelopper les valeurs de réussite dans un Right,
y compris avec ok() pour une réussite sans valeur ; ne pas mélanger des Either
et des valeurs brutes dans le contrat de retour.
*/
type FindUserResult = DEither.Right<"user-found", { name: "Alice" }> | DEither.Left<"user-not-found", undefined>;
```

### [Discrimination et extraction des résultats.](concepts/01-fundamental/03-either/10-discrimination.ts)

Choisir une branche par statut ou information, extraire sa valeur et traiter les autres cas.
 
### [Décisions exhaustives sur les résultats.](concepts/01-fundamental/03-either/20-exhaustive-handling.ts)

Sélection et traitement de chaque variante pour détecter les évolutions du contrat.
 
### [Composition avec propagation des échecs.](concepts/01-fundamental/03-either/30-composition.ts)

Enchaîner ou regrouper des opérations en arrêtant le traitement au premier Left.
 
### [Adaptation des résultats au contexte.](concepts/01-fundamental/03-either/40-result-adaptation.ts)

Reclasser les statuts et renommer les informations en conservant les valeurs.
 
### [Conversion des absences et exceptions en résultats.](concepts/01-fundamental/03-either/50-external-results.ts)

Distinguer les refus prévisibles des défaillances d'environnement et adapter les absences ou exceptions en résultats.
 
### [États contextualisés avec Result.](concepts/01-fundamental/03-either/60-contextual-state.ts)

Décrire et discriminer des états sans leur attribuer un sens de succès ou d’échec.
 
## DataStructure

Contrats de données partagés entre TypeScript et runtime : composition, validation, contraintes, représentations, récursivité et erreurs.

### Contrats de données avec DataStructure.

Décrire les données attendues et obtenir des valeurs typées après validation.
 
```ts
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DEither from "@duplojs/lang/either";

// Une structure porte le même contrat dans TypeScript et au runtime.
// L’utiliser aux frontières du logiciel pour vérifier les données encore inconnues.
const userStructure = DDataStructure.object({
	name: DDataStructure.string(),
	email: DDataStructure.string([DDataStructure.email()]),
});
type User = DDataStructure.StructureValue<typeof userStructure>;

declare const input: unknown;
const result = userStructure.check(input);
if (DEither.isRight(result)) {
	const user: User = DEither.unwrapRight(result);
}
// Un Left conserve une erreur structurée lorsque la validation échoue.
```

### [Composition des contrats de données.](concepts/01-fundamental/04-data-structure/10-structure.ts)

Construire et réutiliser des structures pour décrire des données simples ou composées.
 
### [Contraintes de validation dans les structures.](concepts/01-fundamental/04-data-structure/20-constraint.ts)

Ajouter et cumuler des contraintes compatibles, fournies ou personnalisées.
 
### [Validation des données entrantes.](concepts/01-fundamental/04-data-structure/30-validation.ts)

Vérification, conversion et narrowing aux frontières du logiciel, en synchrone ou asynchrone.
 
### [Changement de représentation avec des codecs.](concepts/01-fundamental/04-data-structure/40-codecs.ts)

Encoder et décoder les données avec un même contrat, selon leur type fondamental.
 
### [Contrats de données récursifs.](concepts/01-fundamental/04-data-structure/50-recursive.ts)

Références différées et cohérence entre un type déclaré et sa structure runtime.
 
### [Interprétation des erreurs de validation et de conversion.](concepts/01-fundamental/04-data-structure/60-interpret-error.ts)

Localiser les données invalides et adapter les messages au contexte ou à la langue.
 
## Chrono

Représentation des instants et durées : création, calculs, comparaison, sérialisation et fuseaux horaires.

### Représentation des instants et des durées.

TheDate et TheTime pour modéliser le temps avec des valeurs immuables.
 
```ts
import * as DChrono from "@duplojs/lang/chrono";

// TheDate représente un instant absolu ; TheTime une durée ou une quantité de temps.
// Privilégier ces types aux Date et number natifs dans le domaine pour rendre ce sens explicite.
const instant = DChrono.createDate("2026-09-30");
const duration = DChrono.createTime(2, "hour");

// La transformation produit un nouvel instant ; la valeur initiale reste inchangée.
const later = DChrono.addTime(instant, duration);
```

### [Création des instants et des durées.](concepts/01-fundamental/05-chrono/10-creation.ts)

Valeurs connues statiquement ou reçues au runtime, et gestion des entrées invalides.
 
### [Calculs et comparaisons temporels.](concepts/01-fundamental/05-chrono/20-manipulation.ts)

Transformer, comparer et décomposer des instants ou durées avec les fonctions Chrono.
 
### [Transport et reconstruction des valeurs temporelles.](concepts/01-fundamental/05-chrono/30-serialized.ts)

Sérialiser, reconnaître et reconstruire les instants et durées en conservant leur valeur.
 
### [Interprétation et affichage dans un fuseau horaire.](concepts/01-fundamental/05-chrono/40-timezone.ts)

Interpréter une heure locale et lire ou présenter un instant dans le fuseau demandé.
 
## Modélisation

Identités métier, modèles de données, états et transitions, preuves de passage et identité des opérations dans les contrats.

### [Identité et contraintes des types métier.](concepts/01-fundamental/06-modeling/10-new-type.ts)

Distinguer des valeurs de même représentation par des NewType propres à leur rôle métier.
 
### [Entités métier et hydratation.](concepts/01-fundamental/06-modeling/20-entity.ts)

Déclarer les propriétés métier, hydrater les données externes et mettre à jour les valeurs typées.
 
### [Objets taggés et unions discriminées.](concepts/01-fundamental/06-modeling/30-tagged-object.ts)

Identité transportable, distinction des formes d’un objet et hydratation des données brutes.
 
### [Cycle de vie des entités.](concepts/01-fundamental/06-modeling/40-entity-lifecycle.ts)

États, préconditions et transitions métier représentés par des Flag et des Fact.
 
### [Groupes de TaggedObject.](concepts/01-fundamental/06-modeling/40-tagged-object-group.ts)

Partager des appartenances et composer des propriétés distinctes sur un même TaggedObject.
 
### [Preuves de provenance d’une donnée.](concepts/01-fundamental/06-modeling/50-evidence.ts)

Attester dans les types la provenance d’une donnée et exiger cette garantie dans une opération.
 
### [Identité des fonctions dans les dépendances.](concepts/01-fundamental/06-modeling/60-signed-function.ts)

Exiger une fonction identifiée au-delà de sa seule signature TypeScript.
 
## Discrimination

Sélection et affinement des types dans les unions : identité, valeurs littérales, forme ou prédicats, traitement exhaustif ou partiel.

### [Discrimination des entités par identité.](concepts/01-fundamental/07-discrimination/10-entity.ts)

Sélection exhaustive ou partielle selon le nom métier, avec typage précis des branches.
 
### [Discrimination selon le fait courant.](concepts/01-fundamental/07-discrimination/20-fact.ts)

Choisir une branche selon la Fact portée par une valeur et accéder aux données du fait.
 
### [Discrimination des objets par tag.](concepts/01-fundamental/07-discrimination/30-tagged-object.ts)

Identifier la forme d’un objet par son tag et traiter tout ou partie de l’union.
 
### [Discrimination des erreurs par identifiant.](concepts/01-fundamental/07-discrimination/40-error.ts)

Sélection exhaustive ou partielle des erreurs DuploJS, avec typage précis des branches et des cas restants.
 
### [Discrimination des valeurs littérales.](concepts/01-fundamental/07-discrimination/50-literal.ts)

Traitement exhaustif ou partiel d’une union selon la valeur, avec branches typées.
 
### [Discrimination par la forme des données.](concepts/01-fundamental/07-discrimination/60-shape.ts)

Sélectionner les variantes sans identité explicite par des patterns, y compris imbriqués.
 
### [Discrimination par prédicats et élimination.](concepts/01-fundamental/07-discrimination/70-predicate.ts)

Affiner les branches et réduire les cas restants, avec sélection positive ou inverse.
 
## Kind

Identité et métadonnées internes des objets de l'écosystème, reconnaissables au typage et au runtime.

### Identité des objets avec les kinds

De nombreux objets DuploJS portent des kinds pour être reconnus et distingués malgré le typage structurel de TypeScript.

Ces clés textuelles au runtime, représentées sous un symbole dans les types, portent identité et métadonnées. Leur reconnaissance survit au transport si la sérialisation les préserve.

Les kinds servent surtout à construire les outils ; utiliser DuploJS ne demande généralement pas de les manipuler directement.

### [Métadonnées internes des kinds](concepts/01-fundamental/08-kind/20-metadata.md)

Un petit store attaché à l'objet, exploitable dans les types ou au runtime selon son contrat.


### [Transport de l'identité entre programmes](concepts/01-fundamental/08-kind/30-transport.md)

Reconnaître une donnée après désérialisation sans dépendre du constructeur de son runtime d'origine.


## Pratiques de code

Choisir les constructions fonctionnelles, valider les entrées et propager les résultats sans perdre les garanties de typage.

### [Affecter une valeur selon plusieurs conditions.](concepts/01-fundamental/09-code-practices/10-conditional-assignment.ts)

Utiliser justExec pour initialiser une constante avec le résultat de branches locales.
 
### [Valider les entrées et adapter les appels externes.](concepts/01-fundamental/09-code-practices/20-external-inputs.ts)

Identifier les données inconnues dès leur réception et exposer les données validées ou les refus dans des Either.
 
### [Remplacer les boucles for selon leur intention.](concepts/01-fundamental/09-code-practices/30-for-loops.ts)

Transformer, accumuler avec poursuite ou arrêt, et répéter sans collection.
 
### [Remplacer les boucles while.](concepts/01-fundamental/09-code-practices/40-while-loops.ts)

Répéter jusqu'à une condition d'arrêt, faire circuler un état ou produire une séquence.
 
### [Gérer et propager les résultats entre les couches.](concepts/01-fundamental/09-code-practices/50-result-handling.ts)

Chaque fonction exploite les résultats utiles à son rôle et transmet les autres dans son retour typé.
 
### [Déclarer directement les valeurs dont les garanties sont connues.](concepts/01-fundamental/09-code-practices/60-safe-declarations.ts)

Privilégier les déclarations sûres pour les constantes et les API qui fournissent les contraintes attendues.
 
### [Exploiter une taille minimale de tableau.](concepts/01-fundamental/09-code-practices/70-guaranteed-access.ts)

Distinguer les indices garantis et les accès potentiellement absents.
 
### [Combiner des sources indépendantes.](concepts/01-fundamental/09-code-practices/80-independent-inputs.ts)

Préparer les arguments séparément avant leur combinaison.
 
### [Conventions des traitements TypeScript.](concepts/01-fundamental/09-code-practices/90-conventions.ts)

Employer les API publiques DuploJS, préserver l'inférence et isoler les effets.
 
# Serveur

## Manipuler des fichiers

Accès cross-platform au système de fichiers : chemins typés avec `Path`, opérations sur fichiers/dossiers/liens et erreurs représentées par `Either`.

### [Manipuler le système de fichiers](concepts/02-server/10-file/10-manipulation.ts)

Lecture, écriture et opérations de système de fichiers avec chemins typés et résultats `Either`.
 
### [Chemins typés](concepts/02-server/10-file/20-path.ts)

Contraintes `Path`, `Absolute` et `Segment` pour valider, extraire et résoudre des chemins Unix.
 
### [Manipuler les fichiers et leurs erreurs.](concepts/02-server/10-file/30-results.ts)

Lire, écrire et lister avec les fonctions serveur, puis traiter les causes techniques conservées dans les Either.
 
### [Décoder un chemin en fichier existant de taille bornée.](concepts/02-server/10-file/40-structures.ts)

Le codec construit l'interface ; les contraintes consultent le disque.
 
## HTTP

Développement d’API HTTP avec DuploJS, de la définition des routes au démarrage du serveur.

### [Démarrer un serveur HTTP avec Node.](concepts/02-server/20-http/10-init.ts)

Enregistrer les routes dans un Hub puis lancer le connecteur Node.
 
### [Créer une route HTTP](concepts/02-server/20-http/20-route.ts)

Définir les entrées d'une route, préparer les données du traitement et produire sa réponse HTTP.
 
### [Définir une politique de gestion de tokens](concepts/02-server/20-http/40-jwt.ts)

Déclaration d'une politique unique pour créer et vérifier une famille de tokens.
 
### [Générer la documentation OpenAPI d'une API HTTP.](concepts/02-server/20-http/50-open-api.ts)

Décrire les réponses des routes et exposer leur documentation.
 
### [Préserver les valeurs dans les échanges JSON](concepts/02-server/20-http/60-json-codecs.ts)

Transport des valeurs avec les JSON codecs et continuité entre les types
des réponses du serveur et les valeurs reçues par le client.
 
### [Réponses prédites et réponses de hooks.](concepts/02-server/20-http/70-predicted-responses.ts)

Distinguer les réponses du contrat de route et celles produites par les hooks serveur.
 
### [Enrichir le floor et adapter les résultats applicatifs.](concepts/02-server/20-http/80-application.ts)

Préparer les préconditions, traduire les refus en HTTP et transmettre les garanties au handler.
 
### Vérifications et flux réutilisables

Choisir entre une opération, son interprétation HTTP, une séquence d'étapes et les préconditions d'une famille de routes.

#### [Vérifier une entrée avec un checker.](concepts/02-server/20-http/30-routines/10-checker.ts)

Déclarer des résultats nommés, sélectionner celui attendu et répondre en cas de refus.
 
#### [Appliquer un checker avec un preset.](concepts/02-server/20-http/30-routines/20-preset.ts)

Réutiliser la sélection du résultat et sa réponse de refus sans les répéter dans chaque route.
 
#### [Réutiliser des étapes avec un process.](concepts/02-server/20-http/30-routines/30-process.ts)

Extraire et vérifier une entrée, exporter la donnée retenue et l'importer dans une route.
 
#### [Appliquer un process à plusieurs routes avec un preflight.](concepts/02-server/20-http/30-routines/40-preflight.ts)

Préparer un builder commun puis le réutiliser pour déclarer plusieurs routes.
 
#### [Assembler un flux d’authentification](concepts/02-server/20-http/30-routines/50-authentication.ts)

Adapter une recherche applicative et réutiliser ses garanties dans un process et un preflight.
 
## Environnement

Exploitation des capacités de l’environnement serveur et adaptation aux API des différentes plateformes d’exécution.

### [Capacités de plateforme](concepts/02-server/30-environment/10-platform.ts)

Utilisation des abstractions communes et des connecteurs pour garder le code
applicatif indépendant du runtime.
 
### [Manipuler les variables d'environnement](concepts/02-server/30-environment/20-variable.ts)

Chargement de sources d'environnement, validation par `DataStructure` et
obtention d'une configuration typée.
 
### [Dossiers et capacités du processus.](concepts/02-server/30-environment/30-process.ts)

Choisir l'origine des chemins et décider de la fin du programme au point d'entrée.
 
## Créer des commandes

Création d’interfaces en ligne de commande (CLI) pour les applications serveur.

### [Définir une commande](concepts/02-server/40-command/10-use.ts)

Définition des entrées et du traitement d’une commande CLI.
 
### [Créer des sous-commandes](concepts/02-server/40-command/20-sub-command.ts)

Composition de commandes sous forme d'arbre pour router l'exécution vers
une branche spécialisée.
 
### [Décoder les arguments et les options d'une commande.](concepts/02-server/40-command/30-inputs.ts)

Utiliser directement des NewTypes comme contrats des valeurs reçues depuis le terminal.
 
### [Exécuter une CLI depuis son point d'entrée.](concepts/02-server/40-command/40-execution.ts)

Réunir les commandes et lancer la CLI avec exec.
 
### [Lire les options d’un script.](concepts/02-server/40-command/50-options-only.ts)

Distinguer options validées, aide affichée et erreur avant de lancer le traitement.
 
### [Décrire les entrées facultatives et les listes.](concepts/02-server/40-command/60-optional-inputs.ts)

Combiner arguments optionnels, valeurs de repli, flags et listes bornées.
 
# Client

## Client HTTP

Communication typée avec des API HTTP.

### [Initialiser un client HTTP](concepts/03-client/10-http/10-init.ts)

Configuration d'un client HTTP typé et des paramètres communs aux requêtes.
 
### [Effectuer une requête HTTP](concepts/03-client/10-http/20-request.ts)

Envoi de données et traitement des réponses typées d’une API HTTP.
 
### [Utiliser les hooks du client HTTP](concepts/03-client/10-http/30-hook.ts)

Comportements transversaux et instrumentation du cycle des échanges HTTP.
 
### [Configurer les JSON codecs du client HTTP](concepts/03-client/10-http/40-json-codecs.ts)

Décodage des réponses, codecs personnalisés et référence de typage commune aux clients.
 
### [Sélectionner une réponse par information.](concepts/03-client/10-http/50-by-information.ts)

Accepter le résultat utile et propager les réponses refusées ou les erreurs de requête.
 
### [Sélectionner les réponses par code HTTP.](concepts/03-client/10-http/60-by-code.ts)

Accepter plusieurs statuts et traiter leurs résultats avec Either.
 
### [Typer une API externe sans génération DuploJS.](concepts/03-client/10-http/70-external-api.ts)

Le contrat est écrit à la main ; les réponses n'ont aucun header DuploJS.
 
### [Consommer des événements SSE et un stream typés.](concepts/03-client/10-http/80-streams.ts)

La sélection de la réponse précède la lecture progressive du flux.
 
## Form

Création et gestion de formulaires typés pour les interfaces utilisateur.

### [Intégrer un formulaire dans une page Vue](concepts/03-client/20-form/50-integration.md)

Séparer la logique d'un formulaire de son rendu dans une page Vue.


### [Créer un formulaire](concepts/03-client/20-form/10-init.ts)

Initialisation et cycle de vie d’un formulaire Vue typé.
 
### [Inputs de formulaire réutilisables](concepts/03-client/20-form/20-input.ts)

Création, intégration et validation des champs de saisie d’un formulaire Vue.
 
### [Composer avec les layouts](concepts/03-client/20-form/30-layout.ts)

Composition de la structure des données et des comportements d’un formulaire.
 
### [Personnaliser les templates](concepts/03-client/20-form/40-template.ts)

Personnalisation globale ou locale du rendu Vue des formulaires et de leurs champs.
 
# Tests

## Tests unitaires

Vérification du comportement et du typage des unités de code.

### [Tester un résultat Either](concepts/04-tests/01-unit/10-either.ts)

Vérification des branches, des valeurs et du typage d’un contrat Either.
 
### [Remplacer les implémentations serveur](concepts/04-tests/01-unit/20-server-mocking.ts)

Contrôle de l'environnement et des fonctions serveur pour isoler les tests.
 
### [Surveiller les issues d'un contrat dans les tests.](concepts/04-tests/01-unit/30-exhaustive-results.ts)

Garder l'union inférée complète et faire échouer le test sur une information exclue.
 
### [Tester la propagation d'un refus serveur.](concepts/04-tests/01-unit/40-server-results.ts)

Injecter l'I/O, vérifier ses appels et conserver l'identifiant et la cause de son erreur.
 
## Tests E2E

Vérification des parcours utilisateur dans une application web.

### [Initialiser le client E2E](concepts/04-tests/02-e2e/10-init.ts)

Configuration de l’environnement de test et intégration du site aux fixtures Playwright.
 
### [Architecturer une suite E2E](concepts/04-tests/02-e2e/20-architecture.ts)

Organisation d’une suite E2E selon les pages et les composants du site testé.
 
### [Ecrire un parcours de test](concepts/04-tests/02-e2e/30-testing.ts)

Scénarios utilisateur, interactions et vérifications avec les objets du site.
 
# Type-Driven Design

Concevoir un domaine qui impose les états, les preuves et le déroulement des opérations métier, puis satisfaire ses contrats dans l'application et l'infrastructure.

## Architecture

Répartir la décision métier, la satisfaction des contrats et la réalisation technique entre domaine, application et infrastructure.

### [Frontières entre domaine, application et infrastructure](concepts/05-type-driven-design/01-architecture/10-boundaries.md)

Responsabilités des couches, sens des dépendances et préparation des garanties aux frontières du système.


## Domaines

États et transitions des entités, orchestration par les agrégats, capacités des repositories et preuves de contexte produites par les refinements.

### [Entités, qualifications et faits](concepts/05-type-driven-design/02-domains/10-entities.md)

Modéliser les données et leurs invariants, certifier leurs conditions actuelles et rendre explicites les préconditions des transitions métier.


### [Agrégats, preuves et workflows](concepts/05-type-driven-design/02-domains/20-aggregates.md)

Définir le déroulement d'une opération métier, les preuves qui l'autorisent et les demandes commit, resolve et iterate que l'application doit satisfaire.


### [Repositories : capacités extérieures du domaine](concepts/05-type-driven-design/02-domains/30-repositories.md)

Définir les opérations extérieures utiles au métier, leurs résultats et leurs garanties sans exposer leur réalisation technique.


### [Refinements : qualifier un contexte métier](concepts/05-type-driven-design/02-domains/40-refinements.md)

Vérifier une combinaison d'entités ou de valeurs et produire la preuve de cet état commun sans réaliser de transition.


## Applications

Use cases pour satisfaire les agrégats et ports pour définir leurs capacités extérieures, leurs extensions techniques et leurs dépendances injectables.

### [Use cases : satisfaire les agrégats](concepts/05-type-driven-design/03-applications/10-use-case.md)

Préparer les garanties requises, raccorder les workflows aux ports applicatifs et encadrer leur exécution, notamment transactionnelle.


### [Ports : contrats des dépendances applicatives](concepts/05-type-driven-design/03-applications/20-ports.md)

Définir les capacités requises par l'application, étendre les résultats des contrats du domaine et rendre leurs implémentations injectables sans dépendre d'une technologie.


## Infrastructure

Fournir les capacités techniques avec des Providers, réaliser les garanties des ports avec des adaptateurs, résoudre les use cases et adapter leurs entrées et résultats aux systèmes concrets.

### [Infrastructure : réaliser et raccorder les contrats](concepts/05-type-driven-design/04-infrastructure/10-implementation.md)

Implémenter les ports applicatifs avec des adaptateurs, établir réellement leurs garanties et exposer les opérations aux consommateurs.


### [Providers : fournir les capacités techniques](concepts/05-type-driven-design/04-infrastructure/20-providers.md)

Organiser l'accès aux services tiers et l'initialisation des ressources techniques utilisées par l'infrastructure.


