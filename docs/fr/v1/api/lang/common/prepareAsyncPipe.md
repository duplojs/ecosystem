---
title: "DCommon.prepareAsyncPipe | référence API Common"
description: "DCommon.prepareAsyncPipe : prépare une fabrique de compositions asynchrones typées."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "preparePipe"
  link: "/fr/v1/api/lang/common/preparePipe"
next:
  text: "pipeCall"
  link: "/fr/v1/api/lang/common/pipeCall"
---

# prepareAsyncPipe

`DCommon.prepareAsyncPipe` crée une fabrique de compositions asynchrones partageant une contrainte de type en entrée. Chaque composition est une fonction différée qui attend l’entrée et les résultats des étapes, comme `asyncPipe`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/prepareAsyncPipe.ts-->
```

## Syntaxe

```ts
export function prepareAsyncPipe<
	GenericInput extends unknown = unknown,
>(): PrepareAsyncPipe<GenericInput>;
```

La fabrique retournée possède des surcharges pour une à quinze étapes. Le type de l’entrée de chaque étape dépend de la sortie de la précédente.

## Paramètres de type

- `GenericInput` : contrainte commune aux entrées des compositions créées.

## Valeur de retour

Retourne une fabrique `PrepareAsyncPipe<GenericInput>`. Elle accepte une à quinze étapes compatibles et retourne une fonction acceptant une entrée compatible ou une promesse de celle-ci. Cette fonction produit une `Promise` de la valeur finale résolue. Sans type explicite, la contrainte vaut `unknown`.

## Voir aussi

- [DCommon.preparePipe](/fr/v1/api/lang/common/preparePipe) : préparer une fabrique de compositions typées.
- [DCommon.asyncInnerPipe](/fr/v1/api/lang/common/asyncInnerPipe) : composer des étapes asynchrones dans une fonction.
