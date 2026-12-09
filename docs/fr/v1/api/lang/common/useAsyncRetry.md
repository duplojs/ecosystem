---
title: "DCommon.useAsyncRetry | référence API Common"
description: "DCommon.useAsyncRetry répète une opération asynchrone tant que son résultat demande une nouvelle tentative et que la limite n’est pas atteinte."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "timeout"
  link: "/fr/v1/api/lang/common/timeout"
next:
  text: "createAsyncRetry"
  link: "/fr/v1/api/lang/common/createAsyncRetry"
---

# useAsyncRetry

`DCommon.useAsyncRetry` répète une opération asynchrone tant que son résultat demande une nouvelle tentative et que la limite n’est pas atteinte.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/useAsyncRetry/index.ts-->
```

## Syntaxe

```ts
export function useAsyncRetry<
	GenericOutput extends unknown,
>(
	retryFunction: () => Promise<GenericOutput>,
	shouldRetry: (result: GenericOutput) => boolean,
	options: CreateAsyncRetryOptions,
): Promise<GenericOutput>;
```

### Type auxiliaire

```ts
interface CreateAsyncRetryOptions {
	maxRetry: number;
	timeToSleep?: number;
}
```

## Paramètres

- `retryFunction` : opération appelée à chaque essai.
- `shouldRetry` : prédicat du résultat. Un résultat `true` demande un nouvel essai.
- `options` : `maxRetry` fixe le nombre total maximal d’essais et `timeToSleep` ajoute, si sa valeur est non nulle, une pause en millisecondes entre les essais.

## Valeur de retour

Retourne une promesse du dernier résultat. Le premier essai a toujours lieu, même si `maxRetry` est inférieur ou égal à un. Le prédicat n’est pas appelé lorsque la limite est atteinte. Une exception ou un rejet interrompt les tentatives et rejette la promesse.

## Exemples complémentaires

### Atteindre la limite d’essais

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/useAsyncRetry/usage.ts-->
```

## Voir aussi

- [DCommon.createAsyncRetry](/fr/v1/api/lang/common/createAsyncRetry) : préparer une fonction réutilisable avec la même stratégie.
