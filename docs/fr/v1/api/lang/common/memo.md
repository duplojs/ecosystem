---
title: "DCommon.memo | référence API Common"
description: "DCommon.memo diffère un calcul jusqu’au premier accès à `value`, puis conserve son résultat."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createAsyncRetry"
  link: "/fr/v1/api/lang/common/createAsyncRetry"
next:
  text: "memoObject"
  link: "/fr/v1/api/lang/common/memoObject"
---

# memo

`DCommon.memo` diffère un calcul jusqu’au premier accès à `value`, puis conserve son résultat.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/memo.ts-->
```

## Syntaxe

```ts
export function memo<
	GenericOutput extends unknown,
>(
	theFunction: () => GenericOutput,
): Memoized<GenericOutput>;
```

## Paramètres

- `theFunction` : calcul sans paramètre déclenché par le premier accès à `value`.

## Valeur de retour

Retourne un objet dont `value` expose le résultat. Après un calcul réussi, les accès suivants retournent la même valeur sans réexécuter la fonction. Si elle lève une exception, la valeur n’est pas mémorisée et un accès ultérieur réessaie.

## Voir aussi

- [DCommon.memoObject](/fr/v1/api/lang/common/memoObject) : différer la construction d’un objet entier.
