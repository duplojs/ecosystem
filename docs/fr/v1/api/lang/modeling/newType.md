---
title: "NewType | identité métier et contraintes"
description: "Définir et valider des valeurs métier avec DModeling.createNewType."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Modeling"
  link: "/fr/v1/api/lang/modeling/"
next:
  text: "TaggedObject"
  link: "/fr/v1/api/lang/modeling/taggedObject"
---

# NewType

Un NewType donne une identité métier à une valeur. Un identifiant de commande et un identifiant d'utilisateur peuvent tous deux être des chaînes, tout en ayant des rôles différents. Une fonction qui attend un identifiant d'utilisateur ne devrait pas accepter un identifiant de commande par erreur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/newType/index.ts-->
```

`UserId` et `OrderId` sont deux définitions distinctes. Leurs valeurs restent des chaînes utilisables comme telles, mais TypeScript refuse de les interchanger. La transformation `toUpperCase` retourne une chaîne ordinaire : son résultat ne porte plus l'identité `UserId`.

## Fonctionnement

Un NewType se définit à partir de trois éléments :

- Une **structure** décrit la forme de la valeur, par exemple `string`, `number` ou un objet.
- Un **nom** ajoute une identité métier au type par une marque de type.
- Des **contraintes facultatives** décrivent des propriétés supplémentaires, comme une longueur minimale. Leurs vérifications et les garanties de type qu'elles produisent dépendent de chaque contrainte.

La fonction `createNewType` retourne un **handler**. C’est une DataStructure qui conserve cette définition et fournit les opérations de validation. Une **valeur** du NewType est produite ou reconnue à l'aide de ce handler. Ce sont deux choses distinctes : le handler décrit le contrat, la valeur le satisfait.

La marque est une information TypeScript, elle n'ajoute pas d'enveloppe autour de la valeur JavaScript. Une chaîne métier reste une chaîne à l'exécution. TypeScript empêche les échanges incompatibles dans le code typé, mais il n'exécute pas de validation. Les méthodes de validation vérifient la structure et les contraintes à l’exécution avant de fournir une valeur portant ces garanties.

Une opération sur cette valeur peut perdre ou transformer ses garanties. Consultez le type de son résultat : une opération arbitraire ne conserve pas automatiquement l'identité ni les contraintes. Pour obtenir à nouveau le NewType après une transformation, validez le résultat avec le handler.

## Définir un NewType

```ts
export function createNewType<
	GenericName extends Capitalize<string>,
	GenericStructure extends DDataStructure.Structure,
	const GenericNewTypeConstraint extends readonly DDataStructure.Constraint<
		DDataStructure.StructureValue<GenericStructure>
	>[] = readonly [],
>(
	name: GenericName & DCommon.NeverCoalescing<
		ForbiddenTopLevelNewType<DDataStructure.StructureValue<GenericStructure>>,
		unknown
	>,
	structure: GenericStructure,
	newTypeConstraints?: GenericNewTypeConstraint,
): DModeling.NewTypeStructure<
	GenericName,
	DDataStructure.StructureValue<GenericStructure>,
	GenericNewTypeConstraint
>;
```

Cette signature est synthétique : le type de retour exact conserve aussi la restriction calculée sur `name`.

- `name` : nom littéral dont la première lettre est une majuscule. Il détermine l'identité de typage. Choisissez des noms distincts pour des rôles distincts.
- `structure` : DataStructure décrivant la valeur sous-jacente et ses éventuelles contraintes. Un NewType existant ne peut pas servir directement de structure de premier niveau à un autre NewType.
- `newTypeConstraints` : tableau facultatif de contraintes compatibles avec la valeur de `structure`. Il est vide par défaut. Plusieurs contraintes sont vérifiées dans l'ordre, après la structure, jusqu'au premier échec.

La fonction retourne un handler `NewTypeStructure`. Elle ne crée ni ne valide encore de valeur métier. Les contraintes de la structure interne et celles du tableau sont toutes prises en compte lors de la validation. Les garanties de typage produites par les contraintes du tableau sont associées à la marque du NewType.

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/newType/constraints.ts-->
```

Ici, `UserName` doit être une chaîne sans espaces en bordure et d'au moins trois caractères. Sa valeur satisfait également une fonction qui exige une chaîne `Trimmed`. Ces garanties ne sont utilisables qu'après leur établissement, ici par `map`.

## Récupérer le type métier

`DDataStructure.StructureValue<typeof UserName>` extrait le type des valeurs du handler. Utilisez cet alias pour les paramètres et les résultats des fonctions métier. Le handler reste disponible sous le même nom dans l'espace des valeurs, tandis que l'alias existe dans l'espace des types.

## Méthodes et propriétés

Le handler est une DataStructure. Les signatures ci-dessous présentent ses méthodes comme des fonctions déclarées. Elles utilisent ces deux alias pour désigner le type métier et la forme acceptée par `map` :

```ts
type Value = DDataStructure.StructureValue<typeof UserName>;
type Raw = DModeling.NewTypeMap<Value>;
```

`UserName` désigne ici le handler défini plus haut. `NewTypeMap` retire les contraintes de la valeur et, pour les structures compatibles, de ses éléments. Les signatures sont adaptées au handler choisi plutôt que d'exposer les génériques internes qui calculent `Value`. Les résultats `Either` portent une information qui identifie chaque branche.

### `name` et `definition`

```ts
declare const name: "UserName";
```

Pour le handler `UserName`, `name` contient le nom fourni à la création. `definition.inner` donne accès à la structure sous-jacente et `definition.newTypeConstraints` au tableau de contraintes propres au NewType. `definition.constraints` contient les contraintes ajoutées à la structure elle-même.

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

- `data` : valeur dont la forme sous-jacente est déjà connue de TypeScript. Elle n'a pas besoin de porter les marques ou contraintes du NewType.

Les deux méthodes vérifient la structure et les contraintes à l'exécution. Elles retournent un `Right` `map-success` contenant la valeur métier ou un `Left` `map-error` contenant une erreur de validation. `map` peut également retourner `async-error` si une vérification nécessite une opération asynchrone. `asyncMap` attend cette opération et retourne une promesse sans branche `async-error`.

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/newType/map.ts-->
```

Même si `"Jo"` est bien une chaîne, sa longueur échoue à la validation. `error.issues` permet d'examiner les problèmes. Pour une constante dont l'échec est inattendu, `DEither.unwrapRightOrThrow` extrait le succès ou lève une erreur sur un `Left`. Cette fonction appartient à Either, le handler ne fournit pas de méthode `mapOrThrow`.

### `check`, `asyncCheck` et `is`

```ts
declare function check(
	data: unknown,
): (
	| DEither.Right<"check-success", Value>
	| DEither.Left<"check-error", DDataStructure.Error>
	| DEither.Left<"async-error", DDataStructure.ErrorPromise>
);

declare function asyncCheck(
	data: unknown,
): Promise<(
	| DEither.Right<"check-success", Value>
	| DEither.Left<"check-error", DDataStructure.Error>
)>;

declare function is(
	data: unknown,
): data is Value;
```

- `data` : valeur de provenance quelconque, y compris `unknown`.

`check` vérifie la valeur sans exiger que TypeScript connaisse sa forme. Il retourne `check-success` avec la valeur métier, `check-error` avec les détails de validation, ou `async-error` si une vérification est asynchrone. `asyncCheck` attend les vérifications et retourne les branches `check-success` ou `check-error` dans une promesse. `is` est un prédicat synchrone : si le résultat est `true`, TypeScript reconnaît la valeur initiale comme `Value`. Il ne fournit pas les détails d'échec et ne convient pas aux vérifications asynchrones.

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/newType/check.ts-->
```

Choisissez `map` quand la forme de la donnée est déjà connue et `check` quand elle ne l'est pas. Dans les deux cas, les contraintes sont vérifiées à l’exécution.

### `decodeMap` et `asyncDecodeMap`

```ts
declare function decodeMap<
	GenericCodecs extends DDataStructure.Codecs,
>(
	codecs: GenericCodecs,
	data: DDataStructure.EncodedValue<Raw, GenericCodecs>,
): (
	| DEither.Right<"map-success", Value>
	| DEither.Left<"map-error", DDataStructure.Error>
	| DEither.Left<"async-error", DDataStructure.ErrorPromise>
);

declare function decodeMap<
	GenericCodecs extends DDataStructure.Codecs,
>(
	codecs: GenericCodecs,
): (
	data: DDataStructure.EncodedValue<Raw, GenericCodecs>,
) => (
	| DEither.Right<"map-success", Value>
	| DEither.Left<"map-error", DDataStructure.Error>
	| DEither.Left<"async-error", DDataStructure.ErrorPromise>
);

declare function asyncDecodeMap<
	GenericCodecs extends DDataStructure.Codecs,
>(
	codecs: GenericCodecs,
	data: DDataStructure.EncodedValue<Raw, GenericCodecs>,
): Promise<(
	| DEither.Right<"map-success", Value>
	| DEither.Left<"map-error", DDataStructure.Error>
)>;

declare function asyncDecodeMap<
	GenericCodecs extends DDataStructure.Codecs,
>(
	codecs: GenericCodecs,
): (
	data: DDataStructure.EncodedValue<Raw, GenericCodecs>,
) => Promise<(
	| DEither.Right<"map-success", Value>
	| DEither.Left<"map-error", DDataStructure.Error>
)>;
```

- `codecs` : ensemble de codecs utilisé pour décoder la représentation d'entrée.
- `data` : valeur encodée dont la forme est connue de TypeScript selon ces codecs.

Ces méthodes décodent la donnée puis vérifient le NewType. Leurs branches sont celles de `map` et `asyncMap`. La forme à un argument retourne une fonction, utile dans une composition. Pour une entrée encodée inconnue, utilisez `decode`.

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/newType/codecs.ts-->
```

Le jeu de codecs `codecsJson` transforme la chaîne sérialisée en date Chrono, puis `decodeMap` valide le résultat et lui donne l’identité `RegistrationDate`. La valeur obtenue est un objet Chrono. `encode` effectue le chemin inverse et produit une chaîne adaptée au transport JSON. Le résultat typé de `decodeMap` exige ici une chaîne en entrée. `decode`, présenté ci-dessous, accepte quant à lui une donnée inconnue.

### `decode`, `encode` et `parse`

```ts
declare function decode<
	GenericCodecs extends DDataStructure.Codecs,
>(
	codecs: GenericCodecs,
	data: unknown,
): (
	| DEither.Right<"decode-success", Value>
	| DEither.Left<"decode-error", DDataStructure.Error>
	| DEither.Left<"async-error", DDataStructure.ErrorPromise>
);

declare function asyncDecode<
	GenericCodecs extends DDataStructure.Codecs,
>(
	codecs: GenericCodecs,
	data: unknown,
): Promise<(
	| DEither.Right<"decode-success", Value>
	| DEither.Left<"decode-error", DDataStructure.Error>
)>;

declare function encode<
	GenericCodecs extends DDataStructure.Codecs,
>(
	codecs: GenericCodecs,
	data: unknown,
): (
	| DEither.Right<"encode-success", DDataStructure.EncodedValue<Value, GenericCodecs>>
	| DEither.Left<"encode-error", DDataStructure.Error>
	| DEither.Left<"async-error", DDataStructure.ErrorPromise>
);

declare function asyncEncode<
	GenericCodecs extends DDataStructure.Codecs,
>(
	codecs: GenericCodecs,
	data: unknown,
): Promise<(
	| DEither.Right<"encode-success", DDataStructure.EncodedValue<Value, GenericCodecs>>
	| DEither.Left<"encode-error", DDataStructure.Error>
)>;

declare function parse(
	data: unknown,
	codecs?: DDataStructure.Codecs,
): (
	| DEither.Right<"parse-success", Value>
	| DEither.Left<"parse-error", DDataStructure.Error>
	| DEither.Left<"async-error", DDataStructure.ErrorPromise>
);

declare function asyncParse(
	data: unknown,
	codecs?: DDataStructure.Codecs,
): Promise<(
	| DEither.Right<"parse-success", Value>
	| DEither.Left<"parse-error", DDataStructure.Error>
)>;
```

- `codecs` : codecs de décodage ou d'encodage. Pour `parse`, ils sont facultatifs.
- `data` : donnée inconnue à décoder, encoder ou analyser.

`decode` décode puis valide. `encode` valide puis produit une représentation encodée. `parse` analyse la donnée selon la structure et, si fournis, les codecs. Selon la structure, cette analyse peut reconstruire la valeur, par exemple en retirant des propriétés supplémentaires d'un objet. Ces opérations retournent respectivement `decode-success`, `encode-success` ou `parse-success` dans un `Right`, ou l'erreur correspondante `decode-error`, `encode-error` ou `parse-error` dans un `Left`. Elles peuvent aussi retourner `async-error`.

Les variantes `asyncDecode`, `asyncEncode` et `asyncParse` attendent les opérations asynchrones et retournent une promesse du résultat, sans branche `async-error`. L’exemple précédent montre `encode` avec les codecs JSON.

### Autres opérations héritées de DataStructure

Les opérations suivantes sont héritées de DataStructure.

- `isAsynchronous()` indique si la structure interne ou une contrainte du NewType est asynchrone.
- `addConstraint(...constraints)` retourne une structure enrichie de contraintes supplémentaires. Son type de retour est une `Structure`, il ne conserve pas l'interface spécialisée du handler NewType. Pour associer les contraintes à l'identité métier dès sa définition, fournissez-les à `createNewType`.
- `clone()` copie la structure. `setMessage(message)` et `addMessage(message)` permettent de personnaliser les messages de validation.
- `contract<Type>()` vérifie à la compilation que la valeur de la structure correspond exactement au type indiqué. Il ne valide pas de donnée à l’exécution.

## Voir aussi

- [DataStructure](/fr/v1/api/lang/dataStructure/) : définir et valider les structures et leurs contraintes.
- [Either](/fr/v1/api/lang/either/) : traiter explicitement les succès et les échecs.
