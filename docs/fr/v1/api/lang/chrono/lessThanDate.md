---
title: "DChrono.lessThanDate | référence API Chrono"
description: "DChrono.lessThanDate vérifie si une date est antérieure à une date de référence."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "greaterThanOrEqualDate"
  link: "/fr/v1/api/lang/chrono/greaterThanOrEqualDate"
next:
  text: "lessThanOrEqualDate"
  link: "/fr/v1/api/lang/chrono/lessThanOrEqualDate"
---

# lessThanDate

`DChrono.lessThanDate` vérifie si une date est antérieure à une date de référence.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/lessThanDate.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function lessThanDate<
	GenericDate extends TheDate | SerializedTheDate,
>(
	threshold: TheDate | SerializedTheDate,
): (
	date: GenericDate,
) => boolean;
```

### Signature directe

```ts
export function lessThanDate<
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

- [DChrono.greaterThanOrEqualDate](/fr/v1/api/lang/chrono/greaterThanOrEqualDate) : comparer des valeurs temporelles autrement.
- [DChrono.createDate](/fr/v1/api/lang/chrono/createDate) : construire une date Chrono.
