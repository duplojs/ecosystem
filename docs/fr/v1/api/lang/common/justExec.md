---
title: "DCommon.justExec | référence API Common"
description: "DCommon.justExec : exécute immédiatement une fonction sans argument."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "justReturn"
  link: "/fr/v1/api/lang/common/justReturn"
next:
  text: "tap"
  link: "/fr/v1/api/lang/common/tap"
---

# justExec

`DCommon.justExec` exécute immédiatement une fonction sans argument et retourne son résultat. Il permet de calculer une valeur avec un bloc local, puis de l’utiliser dans une composition.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/justExec.ts-->
```

## Syntaxe

```ts
export function justExec<
	GenericOutput extends unknown,
>(theFunction: () => GenericOutput): GenericOutput;
```

## Paramètres

- `theFunction` : fonction sans argument exécutée immédiatement.

## Valeur de retour

Retourne directement le résultat de `theFunction`, avec son type inféré. Si elle retourne une promesse, celle-ci est transmise sans attente supplémentaire. Les exceptions se propagent.

## Voir aussi

- [DCommon.pipe](/fr/v1/api/lang/common/pipe) : composer immédiatement des transformations synchrones.
- [DCommon.asyncPipe](/fr/v1/api/lang/common/asyncPipe) : attendre les étapes d’une composition.
