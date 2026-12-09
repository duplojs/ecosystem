---
title: "DCommon.promiseObject | référence API Common"
description: "DCommon.promiseObject attend les propriétés d’un objet et reconstruit un objet contenant leurs valeurs résolues."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "promiseAll"
  link: "/fr/v1/api/lang/common/promiseAll"
next:
  text: "createExternalPromise"
  link: "/fr/v1/api/lang/common/createExternalPromise"
---

# promiseObject

`DCommon.promiseObject` attend les propriétés d’un objet et reconstruit un objet contenant leurs valeurs résolues.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/promiseObject.ts-->
```

## Syntaxe

```ts
export function promiseObject<
	GenericValue extends AnyValue,
	GenericObject extends Record<string, MaybePromise<GenericValue>>,
>(
	input: GenericObject,
): Promise<SimplifyTopLevel<AwaitedPromiseObject<GenericObject>>>;
```

## Paramètres

- `input` : objet dont les propriétés peuvent contenir des valeurs immédiates ou des promesses.

## Valeur de retour

Retourne une promesse d’un nouvel objet dont chaque propriété conserve son nom et son type résolu. Un rejet rejette la promesse retournée. Les propriétés propres énumérables à clé de chaîne sont utilisées. Seules les instances de `Promise` sont attendues comme propriétés, les autres valeurs sont conservées telles quelles.

## Voir aussi

- [DCommon.promiseAll](/fr/v1/api/lang/common/promiseAll) : attendre les valeurs d’un tuple ou d’un itérable.
