---
title: "DCommon.asyncLoop | référence API Common"
description: "DCommon.asyncLoop : Répète une fonction asynchrone jusqu’à son signal de sortie."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "loopAccumulator"
  link: "/fr/v1/api/lang/common/loopAccumulator"
next:
  text: "asyncLoopAccumulator"
  link: "/fr/v1/api/lang/common/asyncLoopAccumulator"
---

# asyncLoop

`DCommon.asyncLoop` répète une fonction asynchrone jusqu’à son signal de sortie. Chaque tour attend la fin du précédent.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/asyncLoop.ts-->
```

## Syntaxe

```ts
export function asyncLoop<
	GenericExitOutput extends AnyValue = undefined,
	GenericNextOutput extends AnyValue = undefined,
>(
	callback: (params: LoopParams<GenericNextOutput>) => Promise<
		| LoopOutputNextResult<GenericNextOutput | undefined>
		| LoopOutputExitResult<GenericExitOutput>
	>,
): Promise<GenericExitOutput>;
```

Les types `LoopOutputNextResult` et `LoopOutputExitResult` représentent les signaux retournés respectivement par `next` et `exit`.

## Paramètres

- `callback` : fonction asynchrone appelée à chaque tour avec `count`, qui commence à `0`, et les fonctions `next` et `exit`. Retourner `next()` poursuit la boucle. Retourner `exit(valeur)` la termine.

## Valeur de retour

Retourne une promesse de la valeur passée à `exit`, ou de `undefined` si aucune valeur ne lui est fournie. Une donnée passée à `next` n’est pas transmise au tour suivant. Un rejet de la callback rejette la promesse. Sans `exit` ni rejet, la boucle ne se termine pas.

## Voir aussi

- [DCommon.asyncLoopAccumulator](/fr/v1/api/lang/common/asyncLoopAccumulator) : transmettre un état entre les tours asynchrones.
