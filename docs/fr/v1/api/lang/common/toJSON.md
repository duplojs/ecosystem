---
title: "DCommon.toJSON - Référence API Common"
description: "DCommon.toJSON applique récursivement les méthodes toJSON."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "toNative"
  link: "/fr/v1/api/lang/common/toNative"
next:
  text: "createEnum"
  link: "/fr/v1/api/lang/common/createEnum"
---

# toJSON

`DCommon.toJSON` parcourt une valeur et appelle les méthodes `toJSON` rencontrées pour obtenir leur représentation. C’est une transformation prête à l’emploi créée avec `createTransformer`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/toJSON.ts-->
```

## Syntaxe

```ts
export const toJSON: TransformerFunction<"toJSON">;

export type TransformerFunction<
	GenericMethodName extends string = string,
> = <GenericInput extends unknown>(
	input: GenericInput,
) => Transformer<GenericInput, GenericMethodName>;
```

## Paramètres

- `input` : valeur ou structure à transformer, à convertir.

## Valeur de retour

Retourne la structure transformée en conservant les types de retour des méthodes `toJSON`. Le résultat est une valeur JavaScript, pas une chaîne JSON. Il n’est pas garanti sérialisable en JSON.

## Points d’attention

La méthode ciblée est appelée sans argument dès qu’elle est trouvée sur un objet. Son résultat est retourné directement, sans transformation supplémentaire. Sinon, les objets simples et les tableaux ordinaires sont parcourus récursivement. Les autres valeurs et instances sont conservées. Les propriétés symboles et non énumérables ne sont pas parcourues. Les cycles ne sont pas pris en charge.

## Voir aussi

- [DCommon.createTransformer](/fr/v1/api/lang/common/createTransformer) : choisir une autre méthode.
- [DCommon.toNative](/fr/v1/api/lang/common/toNative) : utiliser une autre représentation.
