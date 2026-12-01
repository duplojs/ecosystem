---
title: "DEither.safeCallback | capturer les exceptions d’une callback"
description: "DEither.safeCallback transforme le retour ou l’exception d’une callback en résultat explicite."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "toMaybe"
  link: "/fr/v1/api/lang/either/toMaybe"
next:
  text: "asyncSafeCallback"
  link: "/fr/v1/api/lang/either/asyncSafeCallback"
---

# safeCallback

Exécute une callback et transforme sa valeur ou son exception en résultat explicite. Si elle retourne un `Either`, celui-ci est conservé.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/safeCallback.ts-->
```

## Syntaxe

```ts
export function safeCallback<
	const GenericOutput extends unknown,
>(
	theFunction: () => GenericOutput,
): Extract<ComputeSafeCallbackResult<GenericOutput>, any>;
```

### Types auxiliaires

```ts
type Either = Right | Left;

type ComputeSafeCallbackResult<
	GenericOutput extends unknown,
> = (
	| (
		GenericOutput extends Either
			? GenericOutput
			: GenericOutput extends Promise<infer InferredValue>
				? Promise<ComputeSafeCallbackResult<InferredValue>>
				: SafeCallbackSuccess<GenericOutput>
	)
	| SafeCallbackError
);

type SafeCallbackSuccess<GenericValue extends unknown> = Right<"safe-callback-success", GenericValue>;
type SafeCallbackError = Left<"safe-callback-error", unknown>;
```

## Paramètres

- `theFunction` : callback sans argument, exécutée immédiatement. Elle peut retourner une valeur, un `Either` ou une promesse.

## Valeur de retour

Retourne un `SafeCallbackSuccess` contenant la valeur produite, ou un `SafeCallbackError` contenant l'exception capturée. La valeur de cette erreur est de type `unknown`. Un `Right` ou un `Left` retourné par la callback est transmis sans être encapsulé.

Si la callback retourne une promesse, sa résolution est adaptée selon les mêmes règles et son rejet devient un `SafeCallbackError`. Une exception levée avant le retour de la promesse produit directement un `SafeCallbackError`. Le retour peut donc être immédiat ou asynchrone même pour une callback typée comme retournant une promesse.

La capture est large. Identifiez la cause avant de traiter une erreur comme un refus métier attendu.

## Voir aussi

- [DEither.asyncSafeCallback](/fr/v1/api/lang/either/asyncSafeCallback) : obtenir systématiquement une promesse de résultat.
- [DEither.isLeft](/fr/v1/api/lang/either/isLeft) : reconnaître un résultat `Left`.
