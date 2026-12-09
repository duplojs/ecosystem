---
title: "DCommon.createAsyncRetry | référence API Common"
description: "DCommon.createAsyncRetry crée une fonction asynchrone réutilisable qui répète une opération selon son résultat."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "useAsyncRetry"
  link: "/fr/v1/api/lang/common/useAsyncRetry"
next:
  text: "memo"
  link: "/fr/v1/api/lang/common/memo"
---

# createAsyncRetry

`DCommon.createAsyncRetry` crée une fonction asynchrone réutilisable qui répète une opération selon son résultat.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/createAsyncRetry.ts-->
```

## Syntaxe

```ts
export function createAsyncRetry<
	GenericRetryFunction extends (...args: any[]) => Promise<any>,
>(
	retryFunction: GenericRetryFunction,
	checkFunction: (result: Awaited<ReturnType<GenericRetryFunction>>) => boolean,
	options: CreateAsyncRetryOptions,
): GenericRetryFunction;
```

### Type auxiliaire

```ts
interface CreateAsyncRetryOptions {
	maxRetry: number;
	timeToSleep?: number;
}
```

## Paramètres

- `retryFunction` : opération asynchrone à répéter avec les arguments fournis à la fonction créée.
- `checkFunction` : prédicat qui demande un nouvel essai lorsqu’il retourne `true`.
- `options` : `maxRetry` limite le nombre total d’essais et `timeToSleep` ajoute une pause en millisecondes entre eux lorsque sa valeur est non nulle.

## Valeur de retour

Retourne une fonction conservant le type de `retryFunction`. Chaque appel démarre ses propres tentatives et retourne le dernier résultat. Le premier essai a toujours lieu. Un rejet ou une exception interrompt les tentatives et rejette la promesse.

## Voir aussi

- [DCommon.useAsyncRetry](/fr/v1/api/lang/common/useAsyncRetry) : effectuer une série de tentatives directement.
