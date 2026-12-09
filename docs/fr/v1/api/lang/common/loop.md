---
title: "DCommon.loop | référence API Common"
description: "DCommon.loop : Répète une fonction synchrone jusqu’à son signal de sortie."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "whenElse"
  link: "/fr/v1/api/lang/common/whenElse"
next:
  text: "loopAccumulator"
  link: "/fr/v1/api/lang/common/loopAccumulator"
---

# loop

`DCommon.loop` répète une fonction synchrone jusqu’à ce qu’elle demande la sortie. Il convient à une répétition conditionnelle sans état transmis entre les tours.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/loop.ts-->
```

## Syntaxe

```ts
export function loop<
	GenericExitOutput extends AnyValue = undefined,
	GenericNextOutput extends AnyValue = undefined,
>(
	callback: (params: LoopParams<GenericNextOutput>) =>
		| LoopOutputNextResult<GenericNextOutput>
		| LoopOutputExitResult<GenericExitOutput>,
): GenericExitOutput;
```

Les types `LoopOutputNextResult` et `LoopOutputExitResult` représentent les signaux retournés respectivement par `next` et `exit`.

## Paramètres

- `callback` : fonction appelée à chaque tour avec `count`, qui commence à `0`, et les fonctions `next` et `exit`. Retourner `next()` poursuit la boucle. Retourner `exit(valeur)` la termine.

## Valeur de retour

Retourne la valeur passée à `exit`, ou `undefined` si aucune valeur ne lui est fournie. Une donnée passée à `next` n’est pas transmise au tour suivant. Si aucun tour ne retourne `exit`, la boucle ne se termine pas.

## Voir aussi

- [DCommon.loopAccumulator](/fr/v1/api/lang/common/loopAccumulator) : transmettre un état entre les tours.
