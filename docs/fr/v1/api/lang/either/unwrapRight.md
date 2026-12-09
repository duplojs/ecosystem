---
title: "DEither.unwrapRight - Référence API Either"
description: "DEither.unwrapRight extrait la valeur d’un Right et transmet les autres entrées inchangées."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "matchInformationCombinationOtherwise"
  link: "/fr/v1/api/lang/either/matchInformationCombinationOtherwise"
next:
  text: "unwrapLeft"
  link: "/fr/v1/api/lang/either/unwrapLeft"
---

# unwrapRight

Extrait la valeur d’un `Right` et transmet les autres entrées inchangées.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/unwrapRight.ts-->
```

## Syntaxe

```ts
export function unwrapRight<
	GenericInput extends unknown,
>(
	input: GenericInput,
): GenericInput extends Right
	? GetValue<GenericInput>
	: GenericInput;
```

## Paramètres

- `input` : valeur à examiner, notamment un `Right` ou un `Left`.

## Valeur de retour

Si `input` est un `Right`, retourne sa valeur contenue. Sinon, retourne `input` inchangé, y compris pour un `Left` ou une valeur qui n’est pas un `Either`.

Pour une union, TypeScript extrait le type de la valeur de chaque `Right` et conserve les autres types.

## Voir aussi

- [DEither.unwrapLeft](/fr/v1/api/lang/either/unwrapLeft) : extraire un `Left` en conservant les autres entrées.
