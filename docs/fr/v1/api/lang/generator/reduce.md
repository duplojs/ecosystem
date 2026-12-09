---
title: "DGenerator.reduce - Référence API Generator"
description: "DGenerator.reduce parcourt un itérable avec un accumulateur et permet un arrêt anticipé."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "asyncGroup"
  link: "/fr/v1/api/lang/generator/asyncGroup"
next:
  text: "asyncReduce"
  link: "/fr/v1/api/lang/generator/asyncReduce"
---

# reduce

`DGenerator.reduce` consomme un itérable synchrone pour construire un résultat avec un accumulateur. À chaque valeur, la fonction de réduction poursuit avec un nouvel accumulateur ou interrompt le parcours avec un résultat. 

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/reduce/index.ts-->
```

L’accumulateur contient le nombre de places disponibles, initialement égal à `4`. La demande de `3` places est ignorée avec `next(lastValue)`, puis la dernière demande de `2` places est acceptée.

## Syntaxe

### Signature curifiée

```ts
export function reduce<
	GenericItem extends unknown,
	GenericReduceFrom extends EligibleReduceFromValue,
	GenericExit extends ReduceExit = ReduceExit<never>,
>(
	startValue: GenericReduceFrom,
	theFunction: (
		params: ReduceTheFunctionParams<GenericItem, ReduceFromValue<GenericReduceFrom>>,
	) => ReduceNext<ReduceFromValue<GenericReduceFrom>> | GenericExit,
): (
	iterator: Iterable<GenericItem>,
) => ReduceFromValue<GenericReduceFrom> | (
	DCommon.IsEqual<GenericExit, ReduceExit> extends true
		? never
		: GenericExit["-exit"]
);
```

### Signature directe

```ts
export function reduce<
	GenericItem extends unknown,
	GenericReduceFrom extends EligibleReduceFromValue,
	GenericExit extends ReduceExit = ReduceExit<never>,
>(
	iterator: Iterable<GenericItem>,
	startValue: GenericReduceFrom,
	theFunction: (
		params: ReduceTheFunctionParams<GenericItem, ReduceFromValue<GenericReduceFrom>>,
	) => ReduceNext<ReduceFromValue<GenericReduceFrom>> | GenericExit,
): ReduceFromValue<GenericReduceFrom> | (
	DCommon.IsEqual<GenericExit, ReduceExit> extends true
		? never
		: GenericExit["-exit"]
);
```

`EligibleReduceFromValue` désigne les valeurs initiales acceptées directement ou enveloppées avec `reduceFrom`. `ReduceFromValue` en déduit le type de l’accumulateur. Le type conditionnel ajoute les valeurs de sortie anticipée au résultat.

### Types auxiliaires

```ts
export interface ReduceTheFunctionParams<
	GenericItem extends unknown = unknown,
	GenericOutput extends unknown = unknown,
> {
	item: GenericItem;
	index: number;
	lastValue: GenericOutput;
	next(output: GenericOutput): ReduceNext<GenericOutput>;
	exit<GenericExitValue extends unknown>(output: GenericExitValue): ReduceExit<GenericExitValue>;
	nextWithObject: GenericOutput extends object
		? (object1: GenericOutput, object2: Partial<GenericOutput>) => ReduceNext<GenericOutput>
		: undefined;
	nextPush: GenericOutput extends readonly any[]
		? (array: GenericOutput, ...values: GenericOutput) => ReduceNext<GenericOutput>
		: undefined;
}

export function reduceFrom<GenericValue extends unknown>(
	value: GenericValue,
): ReduceFromResult<GenericValue>;
```

## Paramètres

- `iterator` : itérable synchrone à parcourir dans l’ordre de ses valeurs.
- `startValue` : valeur initiale. Un `number`, `string`, `bigint` ou `boolean` peut être fourni directement. Pour une autre valeur ou un type explicite, utiliser `DGenerator.reduceFrom<Type>(valeur)`.
- `theFunction` : fonction appelée pour chaque valeur avec `item`, son `index` à partir de zéro, l’accumulateur `lastValue` et les fonctions de contrôle ci-dessous. Elle retourne le résultat de l’une de ces fonctions.

### Contrôler le parcours et construire l’accumulateur

- `next(value)` poursuit avec `value`. Pour ignorer une valeur, retourner `next(lastValue)`.
- `nextPush(array, ...values)` poursuit avec une copie du tableau fourni et les valeurs ajoutées. Il est disponible lorsque l’accumulateur est un tableau. Sans valeur ajoutée, il transmet le tableau fourni.
- `nextWithObject(object, changes)` poursuit avec une copie de l’objet et les propriétés de `changes` remplacées. Les valeurs `undefined` de `changes` ne remplacent pas les propriétés existantes. Il est disponible lorsque l’accumulateur est un objet.
- `exit(value)` arrête immédiatement le parcours et retourne `value`, dont le type peut différer de celui de l’accumulateur.

`reduceFrom` enveloppe la valeur initiale. Son générique permet notamment de préciser le type d’un tableau vide, d’un objet ou d’une union. La callback reçoit la valeur initiale elle-même dans `lastValue`, sans son enveloppe.

## Valeur de retour

Retourne le dernier accumulateur lorsque la source est épuisée, ou la valeur passée à `exit` en cas d’arrêt anticipé. Une source vide retourne la valeur initiale sans appeler la fonction de réduction. Le type de retour réunit le type de l’accumulateur et ceux des sorties anticipées.

La réduction consomme la source pendant son appel. Lors d’un `exit`, les valeurs suivantes ne sont pas demandées. Le parcours ferme l’itérateur si celui-ci possède une méthode `return`, comme c’est le cas d’un générateur. Une source infinie ne termine pas sans arrêt anticipé.

## Exemples complémentaires

### Collecter les identifiants des commandes payées

`reduceFrom<readonly string[]>([])` fixe le type de l’accumulateur vide. `nextPush` ajoute un identifiant sans modifier le tableau précédent.

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/reduce/collect.ts-->
```

### Mettre à jour certaines préférences

`nextWithObject` modifie les propriétés associées aux canaux tout en conservant la langue.

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/reduce/summary.ts-->
```

### Arrêter au premier retrait impossible

`exit` retourne un objet décrivant le refus. Le dernier retrait n’est pas demandé à la source.

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/reduce/exit.ts-->
```

## Voir aussi

- [DGenerator.asyncReduce](/fr/v1/api/lang/generator/asyncReduce) : réduire une source avec des opérations asynchrones.
- [DGenerator.group](/fr/v1/api/lang/generator/group) : répartir les valeurs dans des groupes nommés.
