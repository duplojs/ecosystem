---
title: "DChrono.greaterThanDate | référence API Chrono"
description: "DChrono.greaterThanDate vérifie si une date est postérieure à une date de référence."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "equalDate"
  link: "/fr/v1/api/lang/chrono/equalDate"
next:
  text: "greaterThanOrEqualDate"
  link: "/fr/v1/api/lang/chrono/greaterThanOrEqualDate"
---

# greaterThanDate

`DChrono.greaterThanDate` vérifie si une date est postérieure à une date de référence.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/greaterThanDate.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function greaterThanDate<
	GenericDate extends TheDate | SerializedTheDate,
>(
	threshold: TheDate | SerializedTheDate,
): (
	date: GenericDate,
) => boolean;
```

### Signature directe

```ts
export function greaterThanDate<
	GenericDate extends TheDate | SerializedTheDate,
>(
	date: GenericDate,
	threshold: TheDate | SerializedTheDate,
): boolean;
```

## Paramètres

- `date` : date à comparer.
- `threshold` : date de référence.

Chaque date peut être un objet `TheDate` ou une chaîne `SerializedTheDate` valide.

## Valeur de retour

Retourne `true` si la comparaison est satisfaite, sinon `false`. L’égalité retourne `false`. La forme curifiée reçoit `threshold`, puis `date`.

## Voir aussi

- [DChrono.lessThanOrEqualDate](/fr/v1/api/lang/chrono/lessThanOrEqualDate) : comparer des valeurs temporelles autrement.
- [DChrono.createDate](/fr/v1/api/lang/chrono/createDate) : construire une date Chrono.
