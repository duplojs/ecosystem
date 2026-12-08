---
title: "DChrono.equalDate | référence API Chrono"
description: "DChrono.equalDate vérifie si deux dates représentent le même instant."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "subtractMilliseconds"
  link: "/fr/v1/api/lang/chrono/subtractMilliseconds"
next:
  text: "greaterThanDate"
  link: "/fr/v1/api/lang/chrono/greaterThanDate"
---

# equalDate

`DChrono.equalDate` vérifie si deux dates représentent le même instant.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/equalDate.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function equalDate(
	second: TheDate | SerializedTheDate,
): (
	first: TheDate | SerializedTheDate,
) => boolean;
```

### Signature directe

```ts
export function equalDate(
	first: TheDate | SerializedTheDate,
	second: TheDate | SerializedTheDate,
): boolean;
```

## Paramètres

- `first` : première date à comparer.
- `second` : seconde date à comparer.

Chaque date peut être un objet `TheDate` ou une chaîne `SerializedTheDate` valide.

## Valeur de retour

Retourne `true` si les deux valeurs ont le même timestamp, sinon `false`. La forme curifiée reçoit `second`, puis `first`.

## Voir aussi

- [DChrono.equalTime](/fr/v1/api/lang/chrono/equalTime) : comparer des valeurs temporelles autrement.
- [DChrono.createDate](/fr/v1/api/lang/chrono/createDate) : construire une date Chrono.
