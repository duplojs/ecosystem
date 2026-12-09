---
title: "DArray.reduce - Référence API Array"
description: "DArray.reduce parcourt un tableau avec un accumulateur et permet une sortie anticipée."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "group"
  link: "/fr/v1/api/lang/array/group"
next:
  text: "reduceRight"
  link: "/fr/v1/api/lang/array/reduceRight"
---

# reduce

`DArray.reduce` parcourt un tableau de gauche à droite pour construire un résultat à partir d’un accumulateur. À chaque élément, la fonction de réduction choisit de poursuivre avec un nouvel accumulateur ou d’arrêter le parcours avec un résultat. Elle convient aux totaux, aux synthèses et aux traitements qui doivent s’arrêter dès qu’une condition est remplie.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/reduce/index.ts-->
```

L’accumulateur contient le nombre de places disponibles, initialement égal à `4`. Chaque demande est examinée dans l’ordre. Si elle dépasse le nombre de places restantes, `next(lastValue)` conserve le nombre actuel et poursuit le parcours. Sinon, `next` transmet le nombre de places après réservation. La demande de `3` places est ignorée, mais la dernière demande de `2` places peut être acceptée.

## Syntaxe

### Signature curifiée

```ts
export function reduce<
	GenericArray extends readonly unknown[],
	GenericReduceFrom extends EligibleReduceFromValue,
	GenericExit extends ReduceExit = ReduceExit<never>,
>(
	fromValue: GenericReduceFrom,
	theFunction: (
		params: ReduceTheFunctionParams<
			GenericArray,
			ReduceFromValue<GenericReduceFrom>
		>,
	) => ReduceNext<ReduceFromValue<GenericReduceFrom>> | GenericExit,
): (
	array: GenericArray,
) => ReduceFromValue<GenericReduceFrom> | (
	DCommon.IsEqual<GenericExit, ReduceExit> extends true
		? never
		: GenericExit["-exit"]
);
```

### Signature directe

```ts
export function reduce<
	GenericArray extends readonly unknown[],
	GenericReduceFrom extends EligibleReduceFromValue,
	GenericExit extends ReduceExit = ReduceExit<never>,
>(
	array: GenericArray,
	fromValue: GenericReduceFrom,
	theFunction: (
		params: ReduceTheFunctionParams<
			GenericArray,
			ReduceFromValue<GenericReduceFrom>
		>,
	) => ReduceNext<ReduceFromValue<GenericReduceFrom>> | GenericExit,
): ReduceFromValue<GenericReduceFrom> | (
	DCommon.IsEqual<GenericExit, ReduceExit> extends true
		? never
		: GenericExit["-exit"]
);
```

`EligibleReduceFromValue` désigne les valeurs initiales acceptées directement ou enveloppées avec `reduceFrom`. `ReduceFromValue` en déduit le type de l’accumulateur. Le type conditionnel du retour ajoute les valeurs de sortie anticipée lorsque la callback utilise `exit`.

### Types auxiliaires

```ts
interface ReduceTheFunctionParams<
	GenericArray extends readonly unknown[] = unknown[],
	GenericOutput = unknown,
> {
	element: GenericArray[number];
	index: number;
	lastValue: GenericOutput;
	self: GenericArray;
	next(output: GenericOutput): ReduceNext<GenericOutput>;
	exit<GenericExitValue>(output: GenericExitValue): ReduceExit<GenericExitValue>;
	nextWithObject: (
		object1: GenericOutput,
		object2: Partial<GenericOutput>,
	) => ReduceNext<GenericOutput>;
	nextPush: GenericOutput extends readonly unknown[]
		? (
			array: GenericOutput,
			...values: GenericOutput[number][],
		) => ReduceNext<readonly GenericOutput[number][]>
		: undefined;
}

export function reduceFrom<
	GenericValue extends unknown,
>(
	value: GenericValue,
): ReduceFromResult<GenericValue>;
```

## Paramètres

- `array` : tableau à parcourir, du premier au dernier indice.
- `fromValue` : valeur initiale de l’accumulateur. Un `number`, `string`, `bigint` ou `boolean` peut être fourni directement. Pour une autre valeur ou pour définir explicitement le type, utiliser `DArray.reduceFrom<Type>(valeur)`.
- `theFunction` : fonction appelée pour chaque élément. Elle reçoit un objet contenant `element`, son `index`, le tableau d’origine `self`, l’accumulateur `lastValue` et les fonctions de contrôle ci-dessous. Elle doit retourner le résultat de l’une de ces fonctions.

### Contrôler le parcours et construire l’accumulateur

- `next(value)` poursuit avec `value` comme prochain accumulateur. Pour ignorer un élément, retourner `next(lastValue)`.
- `nextPush(array, ...values)` ajoute des valeurs à `array` et poursuit avec le tableau obtenu, sans modifier le tableau fourni. Ce helper évite de combiner séparément `DArray.push` et `next`. Il est disponible lorsque l’accumulateur est un tableau. Sans valeur ajoutée, il transmet le tableau fourni.
- `nextWithObject(object, changes)` poursuit avec une copie de `object` dont seules les propriétés fournies dans `changes` sont remplacées. Les autres sont conservées sans devoir être recopiées une par une. Ce helper évite de combiner séparément `DObject.override` et `next`. Il est disponible lorsque l’accumulateur est un objet. Les propriétés de `changes` dont la valeur est `undefined` ne remplacent pas les propriétés existantes.
- `exit(value)` arrête immédiatement le parcours et retourne `value`. Son type peut différer de celui de l’accumulateur.

`reduceFrom` enveloppe la valeur initiale pour la passer à `reduce`. Il permet notamment de préciser le type d’un tableau vide, d’un objet ou d’une union. La callback reçoit la valeur initiale elle-même dans `lastValue`, pas son enveloppe.

## Valeur de retour

Retourne le dernier accumulateur si le parcours se termine, ou la valeur passée à `exit` en cas d’arrêt anticipé. Un tableau vide retourne la valeur initiale sans appeler la fonction de réduction. Le type de retour réunit le type de l’accumulateur et les types des valeurs de sortie anticipée.

## Exemples complémentaires

### Collecter les identifiants des commandes payées

`reduceFrom` donne au tableau vide son type d’éléments. `nextPush` ajoute un identifiant sans modifier l’accumulateur précédent.

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/reduce/collect.ts-->
```

### Mettre à jour certaines préférences

Chaque canal active une propriété différente. `nextWithObject` conserve les autres préférences, notamment la langue, sans qu’il soit nécessaire de les recopier à chaque tour.

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/reduce/summary.ts-->
```

### Arrêter au premier retrait impossible

Le résultat est soit le solde final, soit un objet indiquant le premier retrait refusé. Les éléments suivants ne sont pas examinés.

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/reduce/exit.ts-->
```

## Voir aussi

- [DArray.reduceRight](/fr/v1/api/lang/array/reduceRight) : parcourir le tableau dans l’autre sens.
- [DArray.group](/fr/v1/api/lang/array/group) : répartir les valeurs dans des groupes nommés.
- [DArray.push](/fr/v1/api/lang/array/push) : ajouter des valeurs à une copie d’un tableau.
- [DObject.override](/fr/v1/api/lang/object/override) : copier un objet en remplaçant certaines de ses propriétés.
