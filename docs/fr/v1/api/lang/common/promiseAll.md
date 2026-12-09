---
title: "DCommon.promiseAll - Référence API Common"
description: "DCommon.promiseAll attend les valeurs d’un tuple ou d’un itérable et conserve les types de chaque position d’un tuple."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "callThen"
  link: "/fr/v1/api/lang/common/callThen"
next:
  text: "promiseObject"
  link: "/fr/v1/api/lang/common/promiseObject"
---

# promiseAll

`DCommon.promiseAll` attend les valeurs d’un tuple ou d’un itérable et conserve les types de chaque position d’un tuple.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/promiseAll.ts-->
```

## Syntaxe

```ts
export function promiseAll<
	const GenericInput extends AnyTuple | Iterable<unknown>,
>(
	input: GenericInput,
): GenericInput extends AnyTuple
	? Promise<{ -readonly [Prop in keyof GenericInput]: Awaited<GenericInput[Prop]> }>
	: GenericInput extends Iterable<infer InferredValue>
		? Promise<Awaited<InferredValue>[]>
		: never;
```

## Paramètres

- `input` : tuple ou itérable de valeurs immédiates ou promises.

## Valeur de retour

Retourne une promesse du tableau des valeurs résolues, dans l’ordre de l’entrée. Pour un tuple, chaque position conserve son type résolu. Un rejet rejette la promesse retournée.

## Voir aussi

- [DCommon.promiseObject](/fr/v1/api/lang/common/promiseObject) : attendre les valeurs nommées d’un objet.
