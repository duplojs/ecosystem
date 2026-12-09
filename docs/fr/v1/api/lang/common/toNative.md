---
title: "DCommon.toNative | référence API Common"
description: "DCommon.toNative applique récursivement les méthodes toNative."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createTransformer"
  link: "/fr/v1/api/lang/common/createTransformer"
next:
  text: "toJSON"
  link: "/fr/v1/api/lang/common/toJSON"
---

# toNative

`DCommon.toNative` parcourt une valeur et appelle les méthodes `toNative` rencontrées pour obtenir leur représentation. C’est une transformation prête à l’emploi créée avec `createTransformer`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/toNative.ts-->
```

## Syntaxe

```ts
export const toNative: TransformerFunction<"toNative">;

export type TransformerFunction<
	GenericMethodName extends string = string,
> = <GenericInput extends unknown>(
	input: GenericInput,
) => Transformer<GenericInput, GenericMethodName>;
```

## Paramètres

- `input` : valeur ou structure à transformer, à convertir.

## Valeur de retour

Retourne la structure transformée en conservant les types de retour des méthodes `toNative`. La représentation dépend de chaque méthode et n’est pas nécessairement une primitive JavaScript.

## Points d’attention

La méthode ciblée est appelée sans argument dès qu’elle est trouvée sur un objet. Son résultat est retourné directement, sans transformation supplémentaire. Sinon, les objets simples et les tableaux ordinaires sont parcourus récursivement. Les autres valeurs et instances sont conservées. Les propriétés symboles et non énumérables ne sont pas parcourues. Les cycles ne sont pas pris en charge.

## Voir aussi

- [DCommon.createTransformer](/fr/v1/api/lang/common/createTransformer) : choisir une autre méthode.
- [DCommon.toJSON](/fr/v1/api/lang/common/toJSON) : utiliser une autre représentation.
