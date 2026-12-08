---
title: "DChrono.sortDates | référence API Chrono"
description: "`DChrono.sortDates` trie des dates par ordre croissant ou décroissant."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "maxDate"
  link: "/fr/v1/api/lang/chrono/maxDate"
next:
  text: "minTime"
  link: "/fr/v1/api/lang/chrono/minTime"
---

# sortDates

`DChrono.sortDates` trie des dates par ordre croissant ou décroissant.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/sortDates.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function sortDates<
	GenericDates extends readonly (TheDate | SerializedTheDate)[],
>(
	type: DCommon.SortType,
): (
	dates: GenericDates & DArray.RequireAtLeastElements<GenericDates, 1>,
) => TheDate[];
```

### Signature directe

```ts
export function sortDates<
	GenericDates extends readonly (TheDate | SerializedTheDate)[],
>(
	dates: GenericDates & DArray.RequireAtLeastElements<GenericDates, 1>,
	type: DCommon.SortType,
): TheDate[];
```

## Paramètres

- `dates` : tableau non vide, éventuellement `readonly`, de `TheDate` ou de chaînes de dates sérialisées valides. Les formes peuvent être mélangées.
- `type` : `"ASC"` pour l’ordre croissant ou `"DSC"` pour l’ordre décroissant.

## Valeur de retour

Retourne un nouveau tableau de `TheDate` triées par leur valeur en millisecondes, sans modifier le tableau initial. TypeScript exige une entrée connue non vide, mais le type du tableau retourné ne conserve pas cette garantie. Les éléments du résultat sont de nouvelles instances.

La forme curifiée permet de fixer l’ordre dans un `pipe`.

## Voir aussi

- [DChrono.minDate](/fr/v1/api/lang/chrono/minDate) : obtenir uniquement la valeur minimale.
- [DChrono.maxDate](/fr/v1/api/lang/chrono/maxDate) : obtenir uniquement la valeur maximale.
