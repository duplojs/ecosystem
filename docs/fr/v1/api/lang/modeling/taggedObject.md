---
title: "TaggedObject | identifier et discriminer des objets"
description: "Définir, construire et discriminer des objets identifiés avec DModeling."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "NewType"
  link: "/fr/v1/api/lang/modeling/newType"
next:
  text: "Entity"
  link: "/fr/v1/api/lang/modeling/entity"
---

# TaggedObject

Un TaggedObject associe une identité à un objet et à ses propriétés. Il permet par exemple de représenter les états d'un livre : un livre disponible ne porte aucune information supplémentaire, tandis qu'un livre emprunté indique l'emprunteur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/taggedObject/index.ts-->
```

`Available` et `Borrowed` sont des définitions distinctes. `state` est un objet construit avec l'identité `Borrowed`. Une union de ces types permet de retrouver les propriétés propres à chaque état en testant son identité.

## Fonctionnement

Un TaggedObject réunit une **structure de données**, une **identité** appelée tag et, éventuellement, des **groupes**. La structure décrit les propriétés, le tag distingue le cas représenté et les groupes permettent de reconnaître des appartenances communes à plusieurs cas. Deux états peuvent avoir exactement les mêmes propriétés et représenter des situations différentes. Leur tag permet de les distinguer sans déduire leur sens de leur forme.

`createTaggedObject` associe un nom à des DataStructures pour ses propriétés et retourne un **handler**. Celui-ci décrit le contrat et fournit les opérations de construction, de validation et de mise à jour. Les objets construits portent leur propre tag. Le handler et ces objets sont donc deux choses distinctes.

Le tag repose sur un [Kind](/fr/v1/api/lang/kind/). Il est stocké à l'exécution dans une clé propre à Kind, avec une valeur chaîne. Ce n'est pas une propriété métier comme `type` que le modèle doit déclarer. Le tag voyage avec l'objet lors d'une sérialisation qui conserve ses propriétés. Choisissez des noms distincts pour des cas distincts : deux définitions portant le même tag ne sont pas distinguées par leur identité. Le tag identifie un type de cas, pas une instance unique de livre.

## Définir un TaggedObject

```ts
export function createTaggedObject<
	GenericTaggedObject extends DModeling.ObjectTag,
>(
	name: DModeling.GetTagValue<GenericTaggedObject>,
): <
	GenericShape extends DModeling.ShapeTaggedObjectStructure<GenericTaggedObject>,
>(
	shape: (
		& GenericShape
		& DModeling.RequireTaggedObjectSameShape<GenericTaggedObject, GenericShape>
	),
) => DModeling.TaggedObjectStructure<GenericTaggedObject>;

export function createTaggedObject<
	GenericTaggedObject extends DModeling.ObjectTag,
	GenericName extends string = never,
	GenericShape extends DDataStructure.ShapeObjectStructure = never,
>(
	name: DModeling.GetTagValue<GenericTaggedObject> | GenericName,
	shape: DModeling.ShapeTaggedObjectStructure<GenericTaggedObject> | GenericShape,
): DModeling.TaggedObjectStructure<
	DModeling.ObjectTag extends GenericTaggedObject
		? DModeling.ObjectTag<GenericName> & DDataStructure.ShapeObjectStructureValue<GenericShape>
		: GenericTaggedObject
>;
```

Le retour de la seconde signature choisit le type fourni ou construit l'intersection du tag et de le type des propriétés. La première forme permet de partir d'un type `ObjectTag` existant et vérifie que les propriétés correspondent au type.

- `name` : valeur littérale du tag. Pour un type groupé, elle comprend les noms des groupes dans l'ordre déclaré.
- `shape` : objet associant chaque propriété à sa DataStructure. Un objet vide convient à un état sans donnée. Contrairement à une Entity, les propriétés peuvent être des structures primitives sans NewType.

La fonction retourne un handler `TaggedObjectStructure`. Elle ne construit ni ne valide encore d'objet.

## Récupérer le type

`DDataStructure.StructureValue<typeof Borrowed>` extrait le type des objets du handler. L'alias peut porter le même nom que le handler, comme dans le premier exemple. Le type comprend le tag et les propriétés en lecture seule, avec leurs éventuelles contraintes.

## Discriminer par identité

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/taggedObject/discrimination.ts-->
```

Les deux états possèdent un `userId`, mais une réservation et un emprunt n'ont pas la même signification. `hasTagValue` vérifie le tag et affine le type dans la branche. `matchWithTaggedObject` choisit un traitement par tag et exige une branche pour chaque variante de l'union. Chaque callback reçoit la variante correspondante.

```ts
declare function getTagValue<
	GenericObjectTag extends DModeling.ObjectTag,
>(
	objectTag: GenericObjectTag,
): DModeling.GetTagValue<GenericObjectTag>;

declare function hasTagValue<
	GenericInput extends unknown,
	GenericTagValue extends (
		GenericInput extends DModeling.ObjectTag
			? DModeling.GetTagValue<GenericInput>
			: never
	),
>(
	value: DCommon.MaybeArray<GenericTagValue>,
): (
	input: GenericInput,
) => input is DModeling.ExtractByTagValue<GenericInput, GenericTagValue>;

declare function hasTagValue<
	GenericInput extends unknown,
	GenericTagValue extends (
		GenericInput extends DModeling.ObjectTag
			? DModeling.GetTagValue<GenericInput>
			: never
	),
>(
	input: GenericInput,
	value: DCommon.MaybeArray<GenericTagValue>,
): input is DModeling.ExtractByTagValue<GenericInput, GenericTagValue>;
```

`getTagValue` retourne le tag d'un objet déjà typé `ObjectTag`. `hasTagValue` accepte un tag ou un tableau de tags et retourne vrai si l'un correspond. Ses signatures réelles sont des prédicats de type : elles sélectionnent dans l'union les variantes portant les tags demandés. La forme à un argument retourne un prédicat pour la composition. Le test porte sur l'identité, il ne valide pas les propriétés.

## Définir et utiliser des groupes

Un groupe associe un nom à d'éventuelles propriétés communes. `ObjectTagGroup<Nom, Propriétés>` décrit ce contrat au niveau des types. `ObjectTagWithGroup<Tag, Groupes>` construit le type d'un objet dont le tag contient les noms de ses groupes et dont les propriétés comprennent celles de chaque groupe. Un objet peut appartenir à plusieurs groupes indépendants.

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/taggedObject/groups.ts-->
```

Le tag de `UserCreated` est `[user][created]event`. Les noms sont ajoutés entre crochets dans l'ordre déclaré, avant `event`. Les groupes imbriqués sont parcourus dans leur ordre et un nom répété n'est ajouté qu'une fois. Leurs propriétés sont combinées. Le groupe `user` impose ainsi `userId` aux objets qui l'utilisent.

`hasTagGroup(event, "user")` reconnaît les deux événements utilisateur et rend leur propriété commune accessible. Ce test laisse plusieurs identités possibles. Pour sélectionner un seul cas, testez son tag complet avec `hasTagValue`.

Un tableau de groupes signifie **au moins un** de ces groupes. `eitherGroup` contient les événements `order` ou `deleted`. Pour exiger plusieurs appartenances, composez les tests comme dans `bothGroups`, qui ne conserve que `UserCreated`. La recherche utilise les fragments `[nom]` présents dans le tag. Elle ne consulte pas de registre de groupes et ne valide pas les propriétés.

```ts
declare function hasTagGroup<
	GenericInput extends DModeling.ObjectTag,
	GenericGroup extends string,
>(
	group: DCommon.MaybeArray<GenericGroup>,
): (
	input: GenericInput,
) => input is Extract<
	GenericInput,
	DModeling.ObjectTag<`${string}[${GenericGroup}]${string}`>
>;

declare function hasTagGroup<
	GenericInput extends DModeling.ObjectTag,
	GenericGroup extends string,
>(
	input: GenericInput,
	group: DCommon.MaybeArray<GenericGroup>,
): input is Extract<
	GenericInput,
	DModeling.ObjectTag<`${string}[${GenericGroup}]${string}`>
>;
```

Ces signatures sont synthétiques. La contrainte exacte de `GenericGroup` limite les noms acceptés aux groupes présents dans les tags littéraux de l’entrée. Les variantes retenues sont également calculées à partir de ces tags. La forme curifiée est pratique pour filtrer ou composer.

### Construire à partir d'un type existant

`taggedObject<Type>(tag, props)` ajoute le tag aux propriétés déjà typées. `createTaggedObjectFactory<Type>(tag)` retourne une fonction réutilisable qui accepte ces propriétés. Ces deux fonctions ne valident pas les données à l’exécution. La fabrique attend un seul type de TaggedObject, pas une union. L'exemple précédent utilise les deux formes.

Pour ajouter une validation à un type existant, utilisez la forme curifiée de `createTaggedObject` :

```ts
const UserCreatedStructure = DModeling.createTaggedObject<UserCreated>("[user][created]event")({
	userId: DDataStructure.string(),
});
```

Les structures doivent correspondre aux propriétés du type, y compris celles héritées de ses groupes. `UserCreatedStructure.map({ userId: "u1" })` ajoute alors le tag et vérifie ces propriétés.

## Méthodes et propriétés

Le handler est une DataStructure. Les signatures présentent ses méthodes comme des fonctions déclarées. Elles sont adaptées à un handler dont `Value` est le type de ses objets et `Raw` la forme brute de leurs propriétés. `GenericTaggedObject` désigne le type d’objet du handler. `Raw` correspond à `DModeling.TaggedObjectMap<DKind.Remove<Value>>`, qui retire les contraintes applicables aux propriétés. Les méthodes héritées travaillent sur l'objet complet, tag compris.

### `name` et `definition`

```ts
declare const name: DModeling.GetTagValue<GenericTaggedObject>;
```

`name` contient le tag du handler. `definition.inner` donne accès à la structure objet des propriétés et du tag. `definition.constraints` contient les contraintes de la structure.

### `new`

```ts
declare function new(
	properties: DCommon.SimplifyTopLevel<DKind.Remove<GenericTaggedObject>>,
): GenericTaggedObject;
```

`handler.new(properties)` ajoute le tag et retourne directement l'objet. Les propriétés doivent déjà satisfaire leurs types et contraintes. Aucune validation à l’exécution n'est effectuée.

### `map` et `asyncMap`

```ts
declare function map(
	data: Raw,
): (
	| DEither.Right<"map-success", Value>
	| DEither.Left<"map-error", DDataStructure.Error>
	| DEither.Left<"async-error", DDataStructure.ErrorPromise>
);

declare function asyncMap(
	data: Raw,
): Promise<(
	| DEither.Right<"map-success", Value>
	| DEither.Left<"map-error", DDataStructure.Error>
)>;
```

- `data` : propriétés sous une forme brute connue de TypeScript, sans le tag ni les contraintes déjà établies.

`map` ajoute le tag et vérifie les propriétés et leurs contraintes. Il retourne un `Right` avec l'objet ou un `Left` contenant l'erreur. Une vérification asynchrone produit `async-error` avec `map`. `asyncMap` attend ces vérifications et retourne une promesse sans cette branche.

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/taggedObject/map.ts-->
```

`rejected` échoue car l'identifiant est trop court. `map` vérifie la donnée sans la corriger.

### `decodeMap` et `asyncDecodeMap`

```ts
declare function decodeMap<
	GenericCodecs extends DDataStructure.Codecs,
>(
	codecs: GenericCodecs,
): (
	data: DDataStructure.EncodedValue<Raw, GenericCodecs>,
) => MapResult;

declare function decodeMap<
	GenericCodecs extends DDataStructure.Codecs,
>(
	codecs: GenericCodecs,
	data: DDataStructure.EncodedValue<Raw, GenericCodecs>,
): MapResult;

declare function asyncDecodeMap<
	GenericCodecs extends DDataStructure.Codecs,
>(
	codecs: GenericCodecs,
): (
	data: DDataStructure.EncodedValue<Raw, GenericCodecs>,
) => Promise<AsyncMapResult>;

declare function asyncDecodeMap<
	GenericCodecs extends DDataStructure.Codecs,
>(
	codecs: GenericCodecs,
	data: DDataStructure.EncodedValue<Raw, GenericCodecs>,
): Promise<AsyncMapResult>;
```

Ces signatures utilisent `MapResult` et `AsyncMapResult` pour les retours respectifs de `map` et `asyncMap` ci-dessus.

- `codecs` : ensemble de codecs utilisé pour décoder les propriétés.
- `data` : propriétés encodées dont la forme est connue selon ces codecs.

Ces méthodes ajoutent le tag, décodent et vérifient les propriétés. La forme à un argument retourne une fonction pour la composition. L'exemple précédent utilise `codecsString` avec `decodeMap`.

### `update`

```ts
declare function update<
	GenericInput extends GenericTaggedObject,
	const GenericPayload extends Partial<DKind.Remove<GenericTaggedObject>>,
>(
	input: GenericInput,
	update: GenericPayload,
): DModeling.TaggedObjectUpdate<GenericInput, GenericPayload>;

declare function update<
	GenericInput extends GenericTaggedObject,
	const GenericPayload extends Partial<DKind.Remove<GenericTaggedObject>>,
>(
	update: GenericPayload,
): (
	input: GenericInput,
) => DModeling.TaggedObjectUpdate<GenericInput, GenericPayload>;
```

- `input` : objet compatible avec le handler.
- `update` : propriétés à remplacer, déjà conformes à leurs types.

`update` reconstruit un objet avec le tag du handler et les propriétés déclarées. Une valeur `undefined` conserve la propriété précédente. Il ne valide pas les nouvelles valeurs. La forme curifiée retourne une fonction de mise à jour.

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/taggedObject/update.ts-->
```

### Autres opérations de DataStructure

Le handler hérite également des opérations de DataStructure :

- `check(data)` et `asyncCheck(data)` vérifient une valeur `unknown`, tag et propriétés compris, et retournent un `Either`. La version asynchrone attend les validations asynchrones. `is(data)` est un prédicat synchrone sans détail d'erreur.
- `decode(codecs, data)` et `asyncDecode(codecs, data)` décodent et vérifient une valeur inconnue. `encode(codecs, data)` et `asyncEncode(codecs, data)` encodent une valeur valide. `parse(data)` et `asyncParse(data)` vérifient et reconstruisent une valeur avec les codecs de parsing.
- `addConstraint(...constraints)` retourne une structure enrichie, dont le type ne conserve pas l'interface spécialisée du handler. `clone()`, `setMessage(message)` et `addMessage(message)` copient ou personnalisent la structure. `contract<Type>()` vérifie l'égalité des types à la compilation.

Contrairement à `map`, `check` et les opérations génériques de décodage attendent une valeur qui porte déjà le tag. Pour des propriétés brutes de forme connue, utilisez `map` ou `decodeMap`.

## Voir aussi

- [NewType](/fr/v1/api/lang/modeling/newType) : donner une identité métier à une valeur.
- [Entity](/fr/v1/api/lang/modeling/entity) : représenter une entité à structure stable dont une propriété peut contenir ces états.
- [matchWithTaggedObject](/fr/v1/api/lang/pattern/matchWithTaggedObject) : traiter une union de TaggedObjects de façon exhaustive.
- [DataStructure](/fr/v1/api/lang/dataStructure/) : définir et valider les structures des propriétés.
