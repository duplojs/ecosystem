---
title: "DChrono.sortTimes | référence API Chrono"
description: "`DChrono.sortTimes` trie des durées par ordre croissant ou décroissant."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "maxTime"
  link: "/fr/v1/api/lang/chrono/maxTime"
next:
  text: "Chrono"
  link: "/fr/v1/api/lang/chrono/"
---

# sortTimes

`DChrono.sortTimes` trie des durées par ordre croissant ou décroissant.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/sortTimes.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function sortTimes<
	GenericTimes extends readonly (TheTime | SerializedTheTime)[],
>(
	type: DCommon.SortType,
): (
	times: GenericTimes & DArray.RequireAtLeastElements<GenericTimes, 1>,
) => TheTime[];
```

### Signature directe

```ts
export function sortTimes<
	GenericTimes extends readonly (TheTime | SerializedTheTime)[],
>(
	times: GenericTimes & DArray.RequireAtLeastElements<GenericTimes, 1>,
	type: DCommon.SortType,
): TheTime[];
```

## Paramètres

- `times` : tableau non vide, éventuellement `readonly`, de `TheTime` ou de chaînes de durées sérialisées valides. Les formes peuvent être mélangées.
- `type` : `"ASC"` pour l’ordre croissant ou `"DSC"` pour l’ordre décroissant.

## Valeur de retour

Retourne un nouveau tableau de `TheTime` triées par leur valeur en millisecondes, sans modifier le tableau initial. TypeScript exige une entrée connue non vide, mais le type du tableau retourné ne conserve pas cette garantie. Les éléments du résultat sont de nouvelles instances.

La forme curifiée permet de fixer l’ordre dans un `pipe`.

## Voir aussi

- [DChrono.minTime](/fr/v1/api/lang/chrono/minTime) : obtenir uniquement la valeur minimale.
- [DChrono.maxTime](/fr/v1/api/lang/chrono/maxTime) : obtenir uniquement la valeur maximale.
