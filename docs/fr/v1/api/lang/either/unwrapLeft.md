---
title: "DEither.unwrapLeft - Référence API Either"
description: "DEither.unwrapLeft extrait la valeur d’un Left et transmet les autres entrées inchangées."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "unwrapRight"
  link: "/fr/v1/api/lang/either/unwrapRight"
next:
  text: "unwrapByInformation"
  link: "/fr/v1/api/lang/either/unwrapByInformation"
---

# unwrapLeft

Extrait la valeur d’un `Left` et transmet les autres entrées inchangées.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/unwrapLeft.ts-->
```

## Syntaxe

```ts
export function unwrapLeft<
	GenericInput extends unknown,
>(
	input: GenericInput,
): GenericInput extends Left
	? GetValue<GenericInput>
	: GenericInput;
```

## Paramètres

- `input` : valeur à examiner, notamment un `Left` ou un `Right`.

## Valeur de retour

Si `input` est un `Left`, retourne sa valeur contenue. Sinon, retourne `input` inchangé, y compris pour un `Right` ou une valeur qui n’est pas un `Either`.

Pour une union, TypeScript extrait le type de la valeur de chaque `Left` et conserve les autres types.

## Voir aussi

- [DEither.unwrapRight](/fr/v1/api/lang/either/unwrapRight) : extraire un `Right` en conservant les autres entrées.
