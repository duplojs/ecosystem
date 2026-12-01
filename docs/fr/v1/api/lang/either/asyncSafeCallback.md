---
title: "DEither.asyncSafeCallback | capturer les exceptions asynchrones"
description: "DEither.asyncSafeCallback adapte une callback ou une promesse en promesse de résultat explicite."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "safeCallback"
  link: "/fr/v1/api/lang/either/safeCallback"
next:
  text: "isRight"
  link: "/fr/v1/api/lang/either/isRight"
---

# asyncSafeCallback

Adapte une callback ou une promesse en résultat explicite, en capturant les exceptions et les rejets. La fonction retourne toujours une promesse.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/asyncSafeCallback.ts-->
```

## Syntaxe

```ts
export function asyncSafeCallback<
	const GenericOutput extends unknown,
>(
	maybeFunction: (() => GenericOutput) | Promise<GenericOutput>,
): Promise<
	ComputeSafeCallbackResult<GenericOutput> | SafeCallbackError
>;
```

### Types auxiliaires

```ts
type Either = Right | Left;

type ComputeSafeCallbackResult<
	GenericOutput extends unknown,
> = Extract<
	| (
		GenericOutput extends Either
			? GenericOutput
			: GenericOutput extends Promise<infer InferredValue>
				? ComputeSafeCallbackResult<InferredValue>
				: SafeCallbackSuccess<GenericOutput>
	),
	any
>;

type SafeCallbackSuccess<GenericValue extends unknown> = Right<"safe-callback-success", GenericValue>;
type SafeCallbackError = Left<"safe-callback-error", unknown>;
```

## Paramètres

- `maybeFunction` : callback sans argument ou promesse à attendre. La callback est exécutée immédiatement et peut retourner une valeur, un `Either` ou une promesse.

## Valeur de retour

Retourne une promesse résolue avec un `SafeCallbackSuccess` contenant la valeur obtenue, ou un `SafeCallbackError` contenant l'exception ou le rejet capturé. La valeur de cette erreur est de type `unknown`. Un `Right` ou un `Left` obtenu est transmis sans être encapsulé.

La capture est large. Identifiez la cause avant de traiter une erreur comme un refus métier attendu. Une promesse passée directement a déjà été créée avant l'appel.

## Voir aussi

- [DEither.safeCallback](/fr/v1/api/lang/either/safeCallback) : adapter une callback avec un retour éventuellement immédiat.
- [DEither.isLeft](/fr/v1/api/lang/either/isLeft) : reconnaître un résultat `Left`.
