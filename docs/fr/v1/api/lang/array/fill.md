---
title: "DArray.fill | remplace une plage par une même valeur"
description: "DArray.fill remplace une plage par une même valeur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "set"
  link: "/fr/v1/api/lang/array/set"
next:
  text: "fillAll"
  link: "/fr/v1/api/lang/array/fillAll"
---

# fill

`DArray.fill` remplace une plage par une même valeur sans modifier le tableau source.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/fill.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function fill<
	GenericArray extends readonly unknown[],
	const GenericValue extends unknown,
>(
	value: GenericValue,
	start: number,
	end: number,
): (
	array: GenericArray,
) => FillOutput<GenericArray, GenericValue>;
```

### Signature directe

```ts
export function fill<
	GenericArray extends readonly unknown[],
	const GenericValue extends unknown,
>(
	array: GenericArray,
	value: GenericValue,
	start: number,
	end: number,
): FillOutput<GenericArray, GenericValue>;
```

Les types de retour nommés décrivent les garanties indiquées ci-dessous.

## Paramètres

- `array` : tableau source, qui reste inchangé.
- `value` : valeur de remplacement.
- `start` : index de début inclus. Un index négatif est compté depuis la fin.
- `end` : index de fin exclu. Un index négatif est compté depuis la fin.

## Valeur de retour

Retourne un nouveau tableau en lecture seule contenant les valeurs d’origine ou `value`. Les contraintes de longueur compatibles sont conservées, mais pas la structure de tuple.

## Points d’attention

La plage suit les règles de `Array.prototype.fill` : les bornes sont ramenées aux limites du tableau et une plage vide ne change aucune valeur. Les deux bornes sont obligatoires.

## Voir aussi

- [DArray.fillAll](/fr/v1/api/lang/array/fillAll) : remplace tous les éléments par une même valeur.
