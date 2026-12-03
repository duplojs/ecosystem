---
title: "DArray.set | remplace un élément à partir de son index"
description: "DArray.set remplace un élément à partir de son index."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "shift"
  link: "/fr/v1/api/lang/array/shift"
next:
  text: "fill"
  link: "/fr/v1/api/lang/array/fill"
---

# set

`DArray.set` remplace un élément à partir de son index sans modifier le tableau source.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/set.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function set<
	GenericArray extends readonly unknown[],
	const GenericValue extends unknown,
>(
	index: number,
	value: GenericValue,
): (
	array: GenericArray,
) => (
	| GenericArray[number]
	| GenericValue
)[];
```

### Signature directe

```ts
export function set<
	GenericArray extends readonly unknown[],
	const GenericValue extends unknown,
>(
	array: GenericArray,
	index: number,
	value: GenericValue,
): (
	| GenericArray[number]
	| GenericValue
)[];
```

## Paramètres

- `array` : tableau source, qui reste inchangé.
- `index` : index de l’élément à remplacer.
- `value` : valeur de remplacement.

## Valeur de retour

Retourne un nouveau tableau dont les éléments peuvent avoir le type d’origine ou celui de `value`. La structure de tuple et les contraintes de longueur ne sont pas conservées.

## Points d’attention

L’index est ramené dans le tableau par modulo : `-1` désigne le dernier élément et un index supérieur à la longueur revient au début. Un tableau vide provoque une `RangeError`. Les index fractionnaires sont tronqués après normalisation.

## Voir aussi

- [DArray.fill](/fr/v1/api/lang/array/fill) : remplace une plage par une même valeur.
