---
title: "DCommon.createExternalPromise - Référence API Common"
description: "DCommon.createExternalPromise crée une promesse et expose ses fonctions de résolution et de rejet pour les utiliser depuis un autre contexte."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "promiseObject"
  link: "/fr/v1/api/lang/common/promiseObject"
next:
  text: "timeout"
  link: "/fr/v1/api/lang/common/timeout"
---

# createExternalPromise

`DCommon.createExternalPromise` crée une promesse et expose ses fonctions de résolution et de rejet pour les utiliser depuis un autre contexte.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/createExternalPromise.ts-->
```

## Syntaxe

```ts
export function createExternalPromise<
	GenericPromiseValue extends unknown,
>(): ExternalPromise<GenericPromiseValue>;
```

### Type auxiliaire

```ts
interface ExternalPromise<
	GenericValue extends unknown,
> {
	resolve(value: Awaited<GenericValue> | GenericValue | Promise<GenericValue>): void;
	reject(value: unknown): void;
	promise: Promise<Awaited<GenericValue>>;
}
```

## Valeur de retour

Retourne un objet contenant `promise`, `resolve(value)` et `reject(error)`. La promesse suit les règles habituelles de résolution et de rejet des promesses JavaScript.

## Voir aussi

- [DCommon.promiseObject](/fr/v1/api/lang/common/promiseObject) : attendre plusieurs valeurs nommées.
