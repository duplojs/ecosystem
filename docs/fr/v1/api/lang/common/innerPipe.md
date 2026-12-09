---
title: "DCommon.innerPipe | référence API Common"
description: "DCommon.innerPipe : compose des transformations dans une fonction."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "asyncPipe"
  link: "/fr/v1/api/lang/common/asyncPipe"
next:
  text: "asyncInnerPipe"
  link: "/fr/v1/api/lang/common/asyncInnerPipe"
---

# innerPipe

`DCommon.innerPipe` compose plusieurs transformations en une fonction unaire. Contrairement à `pipe`, il ne reçoit pas encore la valeur à transformer. Il est utile lorsqu’une fonction est attendue, par exemple pour transformer chaque élément d’un tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/innerPipe.ts-->
```

## Syntaxe

Cette signature montre la surcharge à deux étapes. Les surcharges acceptent de une à quinze étapes et vérifient chaque enchaînement.

```ts
export function innerPipe<
	const GenericInput extends unknown,
	const GenericOutputPipe1 extends unknown,
	const GenericOutputPipe2 extends unknown,
>(
	pipe1: (input: GenericInput) => GenericOutputPipe1,
	pipe2: (input: GenericOutputPipe1) => GenericOutputPipe2,
): (input: GenericInput) => BreakGenericLink<GenericOutputPipe2>;
```

`BreakGenericLink` conserve le type du résultat tout en rompant son lien générique avec la composition.

## Paramètres

- `pipe1`, `pipe2`, etc. : transformations exécutées dans l’ordre lors de l’appel de la fonction retournée.

## Valeur de retour

Retourne une fonction qui reçoit la valeur initiale et transmet le résultat de chaque étape à la suivante. Son résultat est celui de la dernière étape. Les types des étapes successives doivent être compatibles.

## Voir aussi

- [DCommon.pipe](/fr/v1/api/lang/common/pipe) : composer immédiatement des transformations synchrones.
- [DCommon.preparePipe](/fr/v1/api/lang/common/preparePipe) : préparer une fabrique de compositions typées.
