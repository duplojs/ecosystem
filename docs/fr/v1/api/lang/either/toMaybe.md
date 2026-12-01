---
title: "DEither.toMaybe | adapter une valeur nullable"
description: "DEither.toMaybe transforme une valeur nullable en Some ou None et conserve les Either existants."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "none"
  link: "/fr/v1/api/lang/either/none"
next:
  text: "safeCallback"
  link: "/fr/v1/api/lang/either/safeCallback"
---

# toMaybe

Transforme une valeur nullable en `Some` ou `None`. Un `Either` existant est conservé tel quel.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/toMaybe.ts-->
```

## Syntaxe

```ts
export function toMaybe<
	GenericInput extends unknown,
>(
	input: GenericInput,
): (
	GenericInput extends Either
		? GenericInput
		: GenericInput extends null | undefined
			? None
			: Some<GenericInput>
);
```

Ici, `Either` désigne `Right | Left`.

## Paramètres

- `input` : valeur à adapter, éventuellement `null`, `undefined` ou un `Either`.

## Valeur de retour

Retourne `None` pour `null` ou `undefined`, et `Some` contenant la valeur pour toute autre entrée qui n'est pas un `Either`. Un `Right` ou un `Left` est retourné sans modification, même s'il ne s'agit pas d'un `Maybe`. Les autres valeurs falsy, comme `0` et `false`, deviennent des `Some`.

Le type de retour reflète chaque variante du type d'entrée. Une union nullable produit ainsi une union de `Some` et de `None`.

## Voir aussi

- [DEither.some](/fr/v1/api/lang/either/some) : construire directement une présence.
- [DEither.none](/fr/v1/api/lang/either/none) : construire directement une absence.
- [DEither.whenIsRight](/fr/v1/api/lang/either/whenIsRight) : traiter une présence tout en transmettant `None`.
