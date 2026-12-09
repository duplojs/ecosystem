---
title: "DCommon.forward | référence API Common"
description: "DCommon.forward : transmet une valeur inchangée."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "pipeCall"
  link: "/fr/v1/api/lang/common/pipeCall"
next:
  text: "justReturn"
  link: "/fr/v1/api/lang/common/justReturn"
---

# forward

`DCommon.forward` retourne la valeur reçue telle quelle. Cette fonction identité est utile pour transmettre explicitement une valeur dans une branche de composition.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/forward.ts-->
```

## Syntaxe

```ts
export function forward<
	GenericValue extends unknown,
>(value: GenericValue): GenericValue;
```

## Paramètres

- `value` : valeur à transmettre.

## Valeur de retour

Retourne `value` avec son type et, pour un objet, la même référence.

## Voir aussi

- [DCommon.justReturn](/fr/v1/api/lang/common/justReturn) : retourner une valeur prédéfinie.
- [DCommon.tap](/fr/v1/api/lang/common/tap) : exécuter un traitement secondaire.
