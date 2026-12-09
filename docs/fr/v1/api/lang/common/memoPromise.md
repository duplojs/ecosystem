---
title: "DCommon.memoPromise | référence API Common"
description: "DCommon.memoPromise diffère un calcul synchrone ou asynchrone et partage son résultat entre les accès à `value`."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "memoObject"
  link: "/fr/v1/api/lang/common/memoObject"
next:
  text: "cast"
  link: "/fr/v1/api/lang/common/cast"
---

# memoPromise

`DCommon.memoPromise` diffère un calcul synchrone ou asynchrone et partage son résultat entre les accès à `value`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/memoPromise/index.ts-->
```

## Syntaxe

```ts
export function memoPromise<
	GenericOutput extends unknown,
>(
	getter: () => MaybePromise<GenericOutput>,
): MemoizedPromise<GenericOutput>;
```

## Paramètres

- `getter` : calcul sans paramètre, pouvant retourner une valeur ou une promesse.

## Valeur de retour

Retourne un objet dont `value` est une valeur ou une promesse. Le premier accès déclenche le calcul et retourne une promesse. Les accès simultanés partagent cette promesse. Après résolution, les accès suivants retournent directement la valeur résolue. Un rejet reste mémorisé par la promesse partagée et ne déclenche pas de nouvelle tentative.

Si le getter lève une exception avant de retourner, le premier accès propage cette exception et les accès suivants reçoivent une promesse qui reste en attente. Aucun mécanisme de réinitialisation n’est fourni.

## Exemples complémentaires

### Réutiliser une promesse rejetée

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/memoPromise/usage.ts-->
```

## Voir aussi

- [DCommon.memo](/fr/v1/api/lang/common/memo) : mémoriser une valeur calculée de façon synchrone.
