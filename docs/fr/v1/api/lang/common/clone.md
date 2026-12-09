---
title: "DCommon.clone - Référence API Common"
description: "DCommon.clone copie récursivement les tableaux et les propriétés des objets."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "simpleClone"
  link: "/fr/v1/api/lang/common/simpleClone"
next:
  text: "transformer"
  link: "/fr/v1/api/lang/common/transformer"
---

# clone

`DCommon.clone` copie récursivement les tableaux et reconstruit les objets à partir de leurs propriétés énumérables à clé chaîne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/clone.ts-->
```

## Syntaxe

```ts
export function clone<
	GenericValue extends unknown = unknown,
>(
	input: GenericValue,
): SimplifyTypeForce<GenericValue>;
```

## Paramètres

- `input` : valeur à copier.

## Valeur de retour

Retourne la copie avec un type calculé à partir de `GenericValue`.

## Points d’attention

Les valeurs primitives et les fonctions sont conservées. Les autres objets, y compris les instances de classe, deviennent des objets ordinaires sans leur prototype. Les clés symboles et marqueurs Kind sont ignorés, les accesseurs sont lus, et les propriétés non énumérables sont absentes. Le type de retour ne garantit donc pas la conservation du comportement d’une instance. Un objet ou tableau copié accessible par plusieurs chemins est copié séparément à chaque passage. Les références circulaires ne sont pas prises en charge.

## Voir aussi

- [DCommon.simpleClone](/fr/v1/api/lang/common/simpleClone) : conserver les instances et les accesseurs propres.
