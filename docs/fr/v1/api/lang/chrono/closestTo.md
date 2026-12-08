---
title: "DChrono.closestTo | référence API Chrono"
description: "`DChrono.closestTo` recherche la date la plus proche d’une date cible dans un itérable."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "eachDate"
  link: "/fr/v1/api/lang/chrono/eachDate"
next:
  text: "minDate"
  link: "/fr/v1/api/lang/chrono/minDate"
---

# closestTo

`DChrono.closestTo` recherche la date la plus proche d’une date cible dans un itérable.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/closestTo/index.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function closestTo(
	targetDate: TheDate | SerializedTheDate,
	params?: ClosestToParams,
): (
	dates: Iterable<TheDate | SerializedTheDate>,
) => TheDate | undefined;
```

### Signature directe

```ts
export function closestTo(
	dates: Iterable<TheDate | SerializedTheDate>,
	targetDate: TheDate | SerializedTheDate,
	params?: ClosestToParams,
): TheDate | undefined;
```

### Type auxiliaire

```ts
export interface ClosestToParams {
	tieBreaker?: "favorPast" | "favorFuture";
}
```

## Paramètres

- `dates` : itérable de `TheDate` ou de dates sérialisées valides.
- `targetDate` : date cible, sous les mêmes formes.
- `params.tieBreaker` : filtre facultatif. `"favorPast"` ne conserve que les dates antérieures ou égales à la cible. `"favorFuture"` ne conserve que les dates postérieures ou égales.

## Valeur de retour

Retourne la `TheDate` admissible dont le timestamp est le plus proche de la cible. Si plusieurs valeurs sont à la même distance, la première rencontrée est conservée. Retourne `undefined` si l’itérable est vide ou si aucune date ne passe le filtre. Cette possibilité reste présente dans le type de retour, même pour une collection connue non vide.

La forme curifiée reçoit la cible et les options avant l’itérable, ce qui facilite son usage dans un `pipe`.

## Exemples complémentaires

### Choisir un côté de la cible dans un pipe

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/closestTo/pipe.ts-->
```


## Voir aussi

- [DChrono.getDifference](/fr/v1/api/lang/chrono/getDifference) : calculer la durée signée entre deux dates.
- [DChrono.minDate](/fr/v1/api/lang/chrono/minDate) : rechercher la date la plus ancienne.
