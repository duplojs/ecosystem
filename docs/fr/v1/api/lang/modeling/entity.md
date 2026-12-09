---
title: "Entity | représenter une entité métier"
description: "Définir et manipuler une entité métier avec DModeling.createEntity."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "TaggedObject"
  link: "/fr/v1/api/lang/modeling/taggedObject"
next:
  text: "Flag"
  link: "/fr/v1/api/lang/modeling/flag"
---

# Entity

Une Entity représente une donnée métier identifiable, comme un livre, avec une structure stable au fil de son cycle de vie. Ses propriétés expriment les informations communes dont le métier a besoin pour créer, consulter et faire évoluer cette entité.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/entity/index.ts-->
```

`Book.Entity` décrit ici un livre par son identifiant, son titre, ses auteurs et sa date de publication. `Id`, `Title`, `Author` et `PublishedAt` sont des [NewTypes](/fr/v1/api/lang/modeling/newType) : chacun donne un sens métier à une valeur et peut lui associer des contraintes. Le type de l’entité associe ces propriétés à l’identité `Book`.

## Fonctionnement

La définition d'une entité rassemble un nom et les structures de ses propriétés. `createEntity` retourne un **handler**, qui conserve cette définition et propose les opérations de construction, de validation et de mise à jour. Une **instance** est une valeur produite à partir de ce handler. Dans l'exemple, `Book.Entity` désigne le handler dans l'espace des valeurs et le type des instances dans l'espace des types.

Une Entity se distingue d'un objet TypeScript ordinaire par l'identité de son type, portée par les instances. Le nom `Book` permet de distinguer une entité livre d'une autre entité, même si leurs propriétés ont la même forme. Cette identité de type ne distingue pas deux livres entre eux. La propriété `id` remplit ce rôle métier dans notre modèle. Sa génération, son unicité et sa persistance relèvent des règles de l'application, elles ne sont pas assurées par `createEntity`.

Les mêmes propriétés restent disponibles tout au long de la vie d'un livre. Les opérations du domaine définissent comment ses propriétés évoluent. Le handler ne définit pas lui-même ces transitions.

## Définir une entité

`createEntity` accepte un nom et une fonction qui retourne les propriétés. La signature suivante est synthétique. Le type de retour exact conserve aussi la restriction calculée qui vérifie récursivement les propriétés.

```ts
export function createEntity<
	GenericName extends Capitalize<string>,
	GenericShape extends DDataStructure.ShapeObjectStructure,
>(
	name: GenericName,
	shape: () => (
		& GenericShape
		& DCommon.NeverCoalescing<
			ForbiddenMissingNewTypeInEntityShape<
				DDataStructure.ShapeObjectStructureValue<GenericShape>
			>,
			unknown
		>
	),
): DModeling.EntityStructure<
	GenericName,
	DDataStructure.ShapeObjectStructureValue<GenericShape>
>;
```

- `name` : nom littéral dont la première lettre est une majuscule. Il détermine l'identité du type d'entité.
- `shape` : fonction sans argument qui retourne les DataStructures associées aux noms des propriétés. Son résultat est évalué à la demande et mémorisé.

Le résultat est un handler `EntityStructure`, lui-même une DataStructure. Aucun livre n'est construit ou validé lors de cette déclaration.

Dans le premier exemple, `createEntityNamespace("Book")` crée un espace de noms de modélisation. `namespace.createEntity(shape)` utilise son nom pour l'entité. Le même namespace permet de définir les NewTypes associés avec `namespace.createNewType` : `Id`, par exemple, reçoit le nom `BookId`. Il est également possible d'appeler directement `DModeling.createEntity("Book", shape)`.

## Définir les propriétés

Les exemples suivants utilisent la même définition de livre. Vous pouvez la consulter ici :

<details>
<summary>Voir entity/book.ts</summary>

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/entity/book.ts-->
```

</details>

Chaque propriété est décrite par une DataStructure. Les valeurs primitives doivent être représentées par des NewTypes. Cette règle s'applique aussi aux feuilles des objets et tableaux imbriqués. Une structure `DDataStructure.string()` utilisée seule comme propriété ne satisfait donc pas le contrat d'une Entity.

Les NewTypes peuvent être combinés avec les structures de DataStructure. Une propriété peut aussi contenir une autre Entity ou un TaggedObject. `null` et `undefined` sont acceptés dans les unions.

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/entity/properties.ts-->
```

`Library.Entity` contient une collection d'entités `Book`, un objet imbriqué, un identifiant nullable et une union de deux TaggedObjects. Les structures `array`, `object`, `nullable` et `union` se composent ainsi pour décrire la forme attendue. `optional` ajoute `undefined` à une valeur et `record` décrit un dictionnaire. Leurs valeurs doivent elles aussi respecter la règle des propriétés.

Cette règle est vérifiée par TypeScript à la définition. Les structures et contraintes sont vérifiées à l’exécution lors d'une opération de validation. Les entités et objets tagués imbriqués doivent porter leur propre identité. `map` ajoute celle de l'entité courante, mais ne construit pas automatiquement les identités imbriquées.

## Récupérer le type d'une entité

`DDataStructure.StructureValue<typeof Book.Entity>` extrait le type des instances à partir du handler. L'alias `Book.Entity` du premier exemple peut ainsi être utilisé comme type de paramètre ou de retour. Il expose les propriétés en lecture seule et conserve les garanties de leurs NewTypes.

## Méthodes et propriétés

Les signatures présentent les méthodes du handler comme des fonctions déclarées. Dans ces déclarations, `GenericName` est le nom de l'entité et `GenericProperties` est le type de ses propriétés, tous deux déterminés par le handler. Les signatures des méthodes héritées sont présentées avec le type `Book.Entity` pour faciliter la lecture.

### `name` et `definition`

```ts
declare const name: GenericName;
```

`name` contient le nom de l'entité. `definition.inner.value` donne accès à la structure objet construite depuis les propriétés et l'identité de l'entité. `definition.constraints` contient les contraintes ajoutées à la structure.

### `new`

```ts
declare function new<
	GenericNewProperties extends GenericProperties,
>(
	properties: (
		& GenericNewProperties
		& ForbiddenMoreKey<GenericProperties, GenericNewProperties>
	),
): (
	& DModeling.Entity<GenericName>
	& DCommon.SimplifyTopLevel<Readonly<GenericNewProperties>>
);
```

`ForbiddenMoreKey` interdit les clés supplémentaires dans `properties`.

- `properties` : toutes les propriétés déclarées, avec leurs types métier déjà établis.

`new` ajoute l'identité du type et retourne directement une instance. Il ne valide ni ne transforme les propriétés. Son type de retour conserve les types précis des valeurs fournies, par exemple une variante ou un tuple.

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/entity/new.ts-->
```

L'identifiant, le titre, l'auteur et la date possèdent déjà leurs types métier. Pour des valeurs qui ne les possèdent pas encore, validez-les d'abord, par exemple avec les handlers des NewTypes, ou utilisez `map` sur toutes les propriétés. Une création métier peut être exprimée par un [Fact](/fr/v1/api/lang/modeling/fact).

### `map` et `asyncMap`

```ts
declare function map(
	data: DModeling.EntityMap<GenericProperties>,
): (
	| DEither.Right<
		"map-success",
		DModeling.Entity<GenericName> & GenericProperties
	>
	| DEither.Left<"map-error", DDataStructure.Error>
	| DEither.Left<"async-error", DDataStructure.ErrorPromise>
);

declare function asyncMap(
	data: DModeling.EntityMap<GenericProperties>,
): Promise<(
	| DEither.Right<
		"map-success",
		DModeling.Entity<GenericName> & GenericProperties
	>
	| DEither.Left<"map-error", DDataStructure.Error>
)>;
```

- `data` : propriétés sous leur forme brute, connue de TypeScript, sans exiger les marques ou les contraintes des NewTypes.

`map` ajoute l'identité de l'entité et vérifie les propriétés et leurs contraintes. Il retourne la valeur métier dans un `Right` ou une erreur de validation dans un `Left`. Si une vérification nécessite un traitement asynchrone, il retourne `async-error`. `asyncMap` attend ce traitement et retourne une promesse sans branche `async-error`.

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/entity/map.ts-->
```

Le premier appel construit un livre à partir de données dont la forme est connue. Le second échoue, car le titre vide ne respecte pas sa longueur minimale. `map` vérifie les contraintes, il ne transforme pas le titre pour le rendre valide. Cette opération peut notamment reconstituer un livre lu dans un repository. Cette lecture ne constitue pas un événement de création métier.

Le handler ne propose pas de `mapOrThrow`. Pour une constante dont l'échec est inattendu, `DEither.unwrapRightOrThrow` extrait le résultat ou lève une erreur. Pour un refus attendu, traitez les branches de l'Either.

### `decodeMap` et `asyncDecodeMap`

```ts
declare function decodeMap<
	GenericCodecs extends DDataStructure.Codecs,
>(
	codecs: GenericCodecs,
	data: DDataStructure.EncodedValue<
		DModeling.EntityMap<GenericProperties>,
		GenericCodecs,
	>,
): (
	| DEither.Right<
		"map-success",
		DModeling.Entity<GenericName> & GenericProperties
	>
	| DEither.Left<"map-error", DDataStructure.Error>
	| DEither.Left<"async-error", DDataStructure.ErrorPromise>
);

declare function decodeMap<
	GenericCodecs extends DDataStructure.Codecs,
>(
	codecs: GenericCodecs,
): (
	data: DDataStructure.EncodedValue<
		DModeling.EntityMap<GenericProperties>,
		GenericCodecs,
	>,
) => (
	| DEither.Right<
		"map-success",
		DModeling.Entity<GenericName> & GenericProperties
	>
	| DEither.Left<"map-error", DDataStructure.Error>
	| DEither.Left<"async-error", DDataStructure.ErrorPromise>
);

declare function asyncDecodeMap<
	GenericCodecs extends DDataStructure.Codecs,
>(
	codecs: GenericCodecs,
	data: DDataStructure.EncodedValue<
		DModeling.EntityMap<GenericProperties>,
		GenericCodecs,
	>,
): Promise<(
	| DEither.Right<
		"map-success",
		DModeling.Entity<GenericName> & GenericProperties
	>
	| DEither.Left<"map-error", DDataStructure.Error>
)>;

declare function asyncDecodeMap<
	GenericCodecs extends DDataStructure.Codecs,
>(
	codecs: GenericCodecs,
): (
	data: DDataStructure.EncodedValue<
		DModeling.EntityMap<GenericProperties>,
		GenericCodecs,
	>,
) => Promise<(
	| DEither.Right<
		"map-success",
		DModeling.Entity<GenericName> & GenericProperties
	>
	| DEither.Left<"map-error", DDataStructure.Error>
)>;
```

- `codecs` : ensemble de codecs utilisé pour décoder la représentation d'entrée.
- `data` : propriétés encodées dont la forme est connue de TypeScript selon ces codecs.

Ces méthodes décodent les propriétés, ajoutent l'identité de l'entité et vérifient la valeur. Elles retournent les mêmes branches que `map` et `asyncMap`. La forme à un argument retourne une fonction pour la composition.

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/entity/decode.ts-->
```

Les codecs JSON décodent ici une date sérialisée en date Chrono, puis la structure vérifie les propriétés. `publishedAt` porte le NewType associé. Contrairement à `map`, `decodeMap` peut donc transformer la représentation des données.

### `check`, `asyncCheck` et `is`

```ts
declare function check(
	data: unknown,
): (
	| DEither.Right<"check-success", Book.Entity>
	| DEither.Left<"check-error", DDataStructure.Error>
	| DEither.Left<"async-error", DDataStructure.ErrorPromise>
);

declare function asyncCheck(
	data: unknown,
): Promise<(
	| DEither.Right<"check-success", Book.Entity>
	| DEither.Left<"check-error", DDataStructure.Error>
)>;

declare function is(
	data: unknown,
): data is Book.Entity;
```

- `data` : valeur de provenance quelconque, y compris `unknown`.

`check` vérifie la valeur complète, identité comprise, et retourne le résultat ou les détails de l'échec. `asyncCheck` attend les vérifications asynchrones. `is` est un prédicat synchrone qui affine le type de la valeur initiale lorsque la vérification réussit. Il ne donne pas les détails de l'échec et ne convient pas à une validation asynchrone.

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/entity/check.ts-->
```

Si `value` est une instance valide de `Book.Entity`, le prédicat permet de l'utiliser comme un livre dans la branche.

Ces méthodes n'ajoutent pas l'identité à un objet brut. Pour hydrater des propriétés de forme connue, utilisez `map`. Pour une donnée externe inconnue, vérifiez d'abord sa forme brute avec une DataStructure adaptée.

### `update`

```ts
declare function update<
	GenericInputEntity extends (DModeling.Entity<GenericName> & GenericProperties),
	const GenericPayload extends Partial<GenericProperties>,
>(
	input: GenericInputEntity,
	update: GenericPayload,
): DModeling.EntityUpdate<GenericInputEntity, GenericPayload>;

declare function update<
	GenericInputEntity extends (DModeling.Entity<GenericName> & GenericProperties),
	const GenericPayload extends Partial<GenericProperties>,
>(
	update: GenericPayload,
): (
	input: GenericInputEntity,
) => DModeling.EntityUpdate<GenericInputEntity, GenericPayload>;
```

- `input` : entité à reconstruire.
- `update` : propriétés à remplacer, avec leurs types métier déjà établis.

`update` retourne une nouvelle entité. Il reprend les propriétés déclarées et remplace celles dont la nouvelle valeur est différente de `undefined`. Une valeur `undefined` conserve donc la propriété précédente. La forme à un argument retourne une fonction pour la composition.

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/entity/update.ts-->
```

Le titre est remplacé par `correctedTitle`. L'identifiant et les auteurs restent ceux du livre d'origine. Les nouvelles propriétés ne sont pas validées par `update`. L'identifiant peut lui aussi être remplacé si le domaine l'autorise, il n'est pas protégé automatiquement.

La reconstruction ne conserve pas les anciens flags ni le fait courant. Ces preuves concernaient la valeur précédente. Dans le domaine, utilisez `update` dans un Fact, établissez les flags correspondant à la nouvelle valeur et appliquez le nouveau fait. Ne recopiez pas les anciennes preuves par spread ou assertion.

### `decode`, `encode` et `parse`

```ts
declare function decode<
	GenericCodecs extends DDataStructure.Codecs,
>(
	codecs: GenericCodecs,
	data: unknown,
): (
	| DEither.Right<"decode-success", Book.Entity>
	| DEither.Left<"decode-error", DDataStructure.Error>
	| DEither.Left<"async-error", DDataStructure.ErrorPromise>
);

declare function encode<
	GenericCodecs extends DDataStructure.Codecs,
>(
	codecs: GenericCodecs,
	data: unknown,
): (
	| DEither.Right<"encode-success", DDataStructure.EncodedValue<Book.Entity, GenericCodecs>>
	| DEither.Left<"encode-error", DDataStructure.Error>
	| DEither.Left<"async-error", DDataStructure.ErrorPromise>
);

declare function parse(
	data: unknown,
	codecs?: DDataStructure.Codecs,
): (
	| DEither.Right<"parse-success", Book.Entity>
	| DEither.Left<"parse-error", DDataStructure.Error>
	| DEither.Left<"async-error", DDataStructure.ErrorPromise>
);

declare function asyncDecode<
	GenericCodecs extends DDataStructure.Codecs,
>(
	codecs: GenericCodecs,
	data: unknown,
): Promise<(
	| DEither.Right<"decode-success", Book.Entity>
	| DEither.Left<"decode-error", DDataStructure.Error>
)>;

declare function asyncEncode<
	GenericCodecs extends DDataStructure.Codecs,
>(
	codecs: GenericCodecs,
	data: unknown,
): Promise<(
	| DEither.Right<"encode-success", DDataStructure.EncodedValue<Book.Entity, GenericCodecs>>
	| DEither.Left<"encode-error", DDataStructure.Error>
)>;

declare function asyncParse(
	data: unknown,
	codecs?: DDataStructure.Codecs,
): Promise<(
	| DEither.Right<"parse-success", Book.Entity>
	| DEither.Left<"parse-error", DDataStructure.Error>
)>;
```

`decode` décode et valide une donnée inconnue. `encode` valide puis encode une donnée. `parse` analyse la donnée selon la structure et les codecs facultatifs. Ces opérations utilisent la structure complète, identité comprise, et ne remplacent pas `decodeMap` pour ajouter le marqueur à des propriétés brutes.

Leurs variantes `asyncDecode`, `asyncEncode` et `asyncParse` retournent une promesse du succès ou de l'erreur correspondante après avoir attendu les traitements asynchrones, sans branche `async-error`.

### Autres opérations de DataStructure

- `isAsynchronous()` indique si la structure comporte une vérification asynchrone.
- `addConstraint(...constraints)` retourne une `Structure` enrichie. Son type ne conserve pas l'interface spécialisée du handler d'entité.
- `clone()` copie la structure. `setMessage(message)` et `addMessage(message)` personnalisent les messages de validation.
- `contract<Type>()` vérifie à la compilation l'égalité du type de valeur avec `Type`, sans valider de donnée.

## Voir aussi

- [NewType](/fr/v1/api/lang/modeling/newType) : donner un rôle et des contraintes aux propriétés.
- [TaggedObject](/fr/v1/api/lang/modeling/taggedObject) : représenter les variantes d'une propriété.
- [Flag](/fr/v1/api/lang/modeling/flag) : porter la preuve d'une condition sur une entité.
- [Fact](/fr/v1/api/lang/modeling/fact) : exprimer une création ou une modification métier.
- [DataStructure](/fr/v1/api/lang/dataStructure/) : définir des structures, contraintes et codecs.
