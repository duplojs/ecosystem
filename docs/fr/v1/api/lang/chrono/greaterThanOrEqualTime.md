---
title: "DChrono.greaterThanOrEqualTime - Référence API Chrono"
description: "DChrono.greaterThanOrEqualTime vérifie si une durée est supérieure ou égale à une durée de référence."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "greaterThanTime"
  link: "/fr/v1/api/lang/chrono/greaterThanTime"
next:
  text: "lessThanTime"
  link: "/fr/v1/api/lang/chrono/lessThanTime"
---

# greaterThanOrEqualTime

`DChrono.greaterThanOrEqualTime` vérifie si une durée est supérieure ou égale à une durée de référence.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/greaterThanOrEqualTime.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function greaterThanOrEqualTime<
	GenericTime extends TheTime | SerializedTheTime,
>(
	threshold: TheTime | SerializedTheTime,
): (
	time: GenericTime,
) => boolean;
```

### Signature directe

```ts
export function greaterThanOrEqualTime<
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

- [DChrono.lessThanTime](/fr/v1/api/lang/chrono/lessThanTime) : comparer des valeurs temporelles autrement.
- [DChrono.createTime](/fr/v1/api/lang/chrono/createTime) : construire une durée Chrono.
