---
title: "DArray.reduceRight | réduire un tableau de droite à gauche"
description: "DArray.reduceRight construit un résultat en parcourant un tableau de droite à gauche."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "reduce"
  link: "/fr/v1/api/lang/array/reduce"
next:
  text: "reverse"
  link: "/fr/v1/api/lang/array/reverse"
---

# reduceRight

`DArray.reduceRight` construit un résultat avec un accumulateur en parcourant le tableau du dernier élément au premier. Ce sens est utile pour construire une structure dans laquelle chaque élément dépend du résultat construit à partir des éléments suivants.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/reduceRight.ts-->
```

Le dernier niveau est construit en premier, sans enfant. Chaque tour crée ensuite un nœud dont l’enfant est la structure déjà construite. Le résultat place ainsi `Shop` à la racine et `Fiction` au dernier niveau. Le même traitement de gauche à droite inverserait cette hiérarchie.

## Syntaxe

### Signature curifiée

```ts
export function reduceRight<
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
export function reduceRight<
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
```

## Paramètres

- `array` : tableau parcouru du dernier au premier indice.
- `fromValue` : valeur initiale. Un `number`, `string`, `bigint` ou `boolean` peut être fourni directement. `DArray.reduceFrom<Type>(valeur)` permet de fournir une autre valeur ou de préciser le type de l’accumulateur.
- `theFunction` : fonction appelée pour chaque élément. Elle reçoit `element`, son `index` dans le tableau d’origine, `self`, l’accumulateur `lastValue` et les fonctions de contrôle. Au premier appel, `lastValue` contient la valeur initiale.

La callback retourne `next(value)` pour continuer avec un nouvel accumulateur ou `exit(value)` pour arrêter immédiatement. Pour un accumulateur tableau, `nextPush(array, ...values)` construit le prochain tableau avec les valeurs ajoutées. Pour un accumulateur objet, `nextWithObject(object, changes)` construit une copie avec les propriétés mises à jour, en ignorant les valeurs `undefined` de `changes`. Ces helpers sont détaillés dans [DArray.reduce](/fr/v1/api/lang/array/reduce).

## Valeur de retour

Retourne le dernier accumulateur ou la valeur fournie à `exit` en cas d’arrêt anticipé. Le type de retour inclut les types de ces valeurs de sortie. Pour un tableau vide, retourne la valeur initiale sans appeler la callback.

## Voir aussi

- [DArray.reduce](/fr/v1/api/lang/array/reduce) : réduire de gauche à droite et découvrir les helpers de réduction.
- [DArray.reverse](/fr/v1/api/lang/array/reverse) : inverser l’ordre des éléments d’un tableau.
