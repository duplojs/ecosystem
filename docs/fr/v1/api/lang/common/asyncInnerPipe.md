---
title: "DCommon.asyncInnerPipe | référence API Common"
description: "DCommon.asyncInnerPipe : compose des transformations asynchrones dans une fonction."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "innerPipe"
  link: "/fr/v1/api/lang/common/innerPipe"
next:
  text: "preparePipe"
  link: "/fr/v1/api/lang/common/preparePipe"
---

# asyncInnerPipe

`DCommon.asyncInnerPipe` construit une fonction asynchrone à partir d’étapes synchrones ou asynchrones. Comme `innerPipe`, il permet de placer une composition là où une fonction est attendue. Son exécution commence seulement à l’appel de la fonction produite.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/asyncInnerPipe.ts-->
```

## Syntaxe

Cette signature montre la surcharge à deux étapes. Les surcharges acceptent de une à quinze étapes et vérifient chaque enchaînement.

```ts
export function asyncInnerPipe<
	const GenericInput extends unknown,
	const GenericOutputPipe1 extends unknown,
	const GenericOutputPipe2 extends unknown,
>(
	pipe1: (input: Awaited<GenericInput>) => GenericOutputPipe1,
	pipe2: (input: Awaited<GenericOutputPipe1>) => GenericOutputPipe2,
): (input: MaybePromise<GenericInput>) => Promise<BreakGenericLink<Awaited<GenericOutputPipe2>>>;
```

`BreakGenericLink` conserve le type du résultat tout en rompant son lien générique avec la composition.

`MaybePromise<GenericInput>` désigne une valeur ou une promesse de cette valeur.

## Paramètres

- `pipe1`, `pipe2`, etc. : transformations exécutées dans l’ordre lors de l’appel de la fonction retournée. Chaque étape reçoit la valeur résolue de la précédente.

## Valeur de retour

Retourne une fonction acceptant une valeur ou une promesse et produisant une `Promise` de la valeur résolue finale. Les étapes sont séquentielles et leurs types résolus doivent être compatibles. Une erreur ou un rejet interrompt la chaîne.

Une collection de promesses n’est pas une promesse de collection. Dans l’exemple, `promiseAll` attend les résultats produits pour chaque élément.

## Voir aussi

- [DCommon.asyncPipe](/fr/v1/api/lang/common/asyncPipe) : attendre les étapes d’une composition.
- [DCommon.innerPipe](/fr/v1/api/lang/common/innerPipe) : composer des étapes dans une fonction.
