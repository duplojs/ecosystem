---
title: "DChrono.greaterThanTime - Référence API Chrono"
description: "DChrono.greaterThanTime vérifie si une durée est supérieure à une durée de référence."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "equalTime"
  link: "/fr/v1/api/lang/chrono/equalTime"
next:
  text: "greaterThanOrEqualTime"
  link: "/fr/v1/api/lang/chrono/greaterThanOrEqualTime"
---

# greaterThanTime

`DChrono.greaterThanTime` vérifie si une durée est supérieure à une durée de référence.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/greaterThanTime.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function greaterThanTime<
	GenericTime extends TheTime | SerializedTheTime,
>(
	threshold: TheTime | SerializedTheTime,
): (
	time: GenericTime,
) => boolean;
```

### Signature directe

```ts
export function greaterThanTime<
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

Retourne `true` si la comparaison est satisfaite, sinon `false`. L’égalité retourne `false`. La forme curifiée reçoit `threshold`, puis `time`.

## Voir aussi

- [DChrono.lessThanOrEqualTime](/fr/v1/api/lang/chrono/lessThanOrEqualTime) : comparer des valeurs temporelles autrement.
- [DChrono.createTime](/fr/v1/api/lang/chrono/createTime) : construire une durée Chrono.
