---
title: "DChrono.lessThanOrEqualTime - Référence API Chrono"
description: "DChrono.lessThanOrEqualTime vérifie si une durée est inférieure ou égale à une durée de référence."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "lessThanTime"
  link: "/fr/v1/api/lang/chrono/lessThanTime"
next:
  text: "betweenThanTime"
  link: "/fr/v1/api/lang/chrono/betweenThanTime"
---

# lessThanOrEqualTime

`DChrono.lessThanOrEqualTime` vérifie si une durée est inférieure ou égale à une durée de référence.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/lessThanOrEqualTime.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function lessThanOrEqualTime<
	GenericTime extends TheTime | SerializedTheTime,
>(
	threshold: TheTime | SerializedTheTime,
): (
	time: GenericTime,
) => boolean;
```

### Signature directe

```ts
export function lessThanOrEqualTime<
	GenericTime extends TheTime | SerializedTheTime,
>(
	time: GenericTime,
	threshold: TheTime | SerializedTheTime,
): boolean;
```

## Paramètres

- `time` : durée à comparer.
- `threshold` : durée de référence.

Chaque durée peut être un objet `TheTime` ou une chaîne `SerializedTheTime` valide.

## Valeur de retour

Retourne `true` si la comparaison est satisfaite, sinon `false`. L’égalité retourne `true`. La forme curifiée reçoit `threshold`, puis `time`.

## Voir aussi

- [DChrono.greaterThanTime](/fr/v1/api/lang/chrono/greaterThanTime) : comparer des valeurs temporelles autrement.
- [DChrono.createTime](/fr/v1/api/lang/chrono/createTime) : construire une durée Chrono.
