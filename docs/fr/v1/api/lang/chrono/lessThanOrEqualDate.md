---
title: "DChrono.lessThanOrEqualDate | référence API Chrono"
description: "DChrono.lessThanOrEqualDate vérifie si une date est antérieure ou égale à une date de référence."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "lessThanDate"
  link: "/fr/v1/api/lang/chrono/lessThanDate"
next:
  text: "betweenThanDate"
  link: "/fr/v1/api/lang/chrono/betweenThanDate"
---

# lessThanOrEqualDate

`DChrono.lessThanOrEqualDate` vérifie si une date est antérieure ou égale à une date de référence.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/lessThanOrEqualDate.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function lessThanOrEqualDate<
	GenericDate extends TheDate | SerializedTheDate,
>(
	threshold: TheDate | SerializedTheDate,
): (
	date: GenericDate,
) => boolean;
```

### Signature directe

```ts
export function lessThanOrEqualDate<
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

Retourne `true` si la comparaison est satisfaite, sinon `false`. L’égalité retourne `true`. La forme curifiée reçoit `threshold`, puis `date`.

## Voir aussi

- [DChrono.greaterThanDate](/fr/v1/api/lang/chrono/greaterThanDate) : comparer des valeurs temporelles autrement.
- [DChrono.createDate](/fr/v1/api/lang/chrono/createDate) : construire une date Chrono.
