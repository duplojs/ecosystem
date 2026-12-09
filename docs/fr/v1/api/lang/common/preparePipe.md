---
title: "DCommon.preparePipe | référence API Common"
description: "DCommon.preparePipe : prépare une fabrique de compositions typées."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "asyncInnerPipe"
  link: "/fr/v1/api/lang/common/asyncInnerPipe"
next:
  text: "prepareAsyncPipe"
  link: "/fr/v1/api/lang/common/prepareAsyncPipe"
---

# preparePipe

`DCommon.preparePipe` crée une fabrique de compositions dont les entrées partagent une contrainte de type. Chaque appel à cette fabrique assemble des étapes et retourne une fonction à appliquer plus tard. À la différence de `pipe`, aucune donnée n’est transformée lors de la préparation.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/preparePipe.ts-->
```

## Syntaxe

```ts
export function preparePipe<
	GenericInput extends unknown = unknown,
>(): PreparePipe<GenericInput>;
```

La fabrique retournée possède des surcharges pour une à quinze étapes. Le type de l’entrée de chaque étape dépend de la sortie de la précédente.

## Paramètres de type

- `GenericInput` : contrainte commune aux entrées des compositions créées.

## Valeur de retour

Retourne une fabrique `PreparePipe<GenericInput>`. Elle accepte une à quinze étapes compatibles et retourne une fonction dont l’entrée respecte la contrainte choisie. Son type de sortie est inféré depuis la dernière étape. Sans type explicite, la contrainte vaut `unknown`.

## Voir aussi

- [DCommon.innerPipe](/fr/v1/api/lang/common/innerPipe) : composer des étapes dans une fonction.
- [DCommon.prepareAsyncPipe](/fr/v1/api/lang/common/prepareAsyncPipe) : préparer une fabrique de compositions asynchrones.
