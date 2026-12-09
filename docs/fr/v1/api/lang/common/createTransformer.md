---
title: "DCommon.createTransformer | référence API Common"
description: "DCommon.createTransformer prépare une transformation récursive réutilisable."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "transformer"
  link: "/fr/v1/api/lang/common/transformer"
next:
  text: "toNative"
  link: "/fr/v1/api/lang/common/toNative"
---

# createTransformer

`DCommon.createTransformer` prépare une transformation récursive réutilisable en fixant le nom de la méthode à appeler.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/createTransformer.ts-->
```

## Syntaxe

```ts
export function createTransformer<
	GenericMethodName extends string,
>(
	methodName: GenericMethodName,
): TransformerFunction<GenericMethodName>;

export type TransformerFunction<
	GenericMethodName extends string = string,
> = <GenericInput extends unknown>(
	input: GenericInput,
) => Transformer<GenericInput, GenericMethodName>;
```

## Paramètres

- `methodName` : nom de la méthode sans argument à appeler.

## Valeur de retour

Retourne une fonction générique qui accepte une valeur et calcule le type de sa représentation. Contrairement à `transformer`, sa signature ne comporte pas `CheckTransformArgument`.

## Points d’attention

La méthode ciblée est appelée sans argument dès qu’elle est trouvée sur un objet. Son résultat est retourné directement, sans transformation supplémentaire. Sinon, les objets simples et les tableaux ordinaires sont parcourus récursivement. Les autres valeurs et instances sont conservées. Les propriétés symboles et non énumérables ne sont pas parcourues. Les cycles ne sont pas pris en charge.

## Voir aussi

- [DCommon.transformer](/fr/v1/api/lang/common/transformer) : fournir la valeur et le nom en un appel.
- [DCommon.toJSON](/fr/v1/api/lang/common/toJSON) : transformation prête à l’emploi.
