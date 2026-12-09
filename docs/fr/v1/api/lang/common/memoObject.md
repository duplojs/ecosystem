---
title: "DCommon.memoObject | référence API Common"
description: "DCommon.memoObject expose un objet dont la construction est différée jusqu’à son utilisation."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "memo"
  link: "/fr/v1/api/lang/common/memo"
next:
  text: "memoPromise"
  link: "/fr/v1/api/lang/common/memoPromise"
---

# memoObject

`DCommon.memoObject` expose un objet dont la construction est différée jusqu’à son utilisation.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/memoObject.ts-->
```

## Syntaxe

```ts
export function memoObject<
	GenericOutput extends object,
>(
	getter: () => GenericOutput,
): GenericOutput;
```

## Paramètres

- `getter` : fonction sans paramètre qui construit l’objet complet.

## Valeur de retour

Retourne un proxy ayant le type de l’objet produit. Un accès à une propriété, une écriture ou une inspection des clés déclenche la construction de l’objet entier. Après un calcul réussi, les propriétés réutilisent cet objet. La mémorisation ne se fait pas propriété par propriété. Si le calcul lève une exception, un accès ultérieur peut le relancer.

## Voir aussi

- [DCommon.memo](/fr/v1/api/lang/common/memo) : mémoriser une valeur accessible par `value`.
