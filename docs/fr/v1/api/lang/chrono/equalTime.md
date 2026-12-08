---
title: "DChrono.equalTime | référence API Chrono"
description: "DChrono.equalTime vérifie si deux durées représentent la même durée."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "betweenThanOrEqualDate"
  link: "/fr/v1/api/lang/chrono/betweenThanOrEqualDate"
next:
  text: "greaterThanTime"
  link: "/fr/v1/api/lang/chrono/greaterThanTime"
---

# equalTime

`DChrono.equalTime` vérifie si deux durées représentent la même durée.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/equalTime.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function equalTime(
	second: TheTime | SerializedTheTime,
): (
	first: TheTime | SerializedTheTime,
) => boolean;
```

### Signature directe

```ts
export function equalTime(
	first: TheTime | SerializedTheTime,
	second: TheTime | SerializedTheTime,
): boolean;
```

## Paramètres

- `first` : première durée à comparer.
- `second` : seconde durée à comparer.

Chaque durée peut être un objet `TheTime` ou une chaîne `SerializedTheTime` valide.

## Valeur de retour

Retourne `true` si les deux valeurs ont le même nombre de millisecondes, sinon `false`. La forme curifiée reçoit `second`, puis `first`.

## Voir aussi

- [DChrono.equalDate](/fr/v1/api/lang/chrono/equalDate) : comparer des valeurs temporelles autrement.
- [DChrono.createTime](/fr/v1/api/lang/chrono/createTime) : construire une durée Chrono.
