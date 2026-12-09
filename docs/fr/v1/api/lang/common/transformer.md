---
title: "DCommon.transformer - Référence API Common"
description: "DCommon.transformer applique une méthode nommée dans une structure imbriquée."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "clone"
  link: "/fr/v1/api/lang/common/clone"
next:
  text: "createTransformer"
  link: "/fr/v1/api/lang/common/createTransformer"
---

# transformer

`DCommon.transformer` applique une méthode nommée aux valeurs qui la possèdent dans une structure imbriquée. Il permet de définir ponctuellement une représentation à partir de cette méthode.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/transformer.ts-->
```

## Syntaxe

```ts
export function transformer<
	GenericInput extends unknown,
	GenericMethodName extends string,
>(
	input: GenericInput & CheckTransformArgument<GenericInput, GenericMethodName>,
	methodName: GenericMethodName,
): Transformer<GenericInput, GenericMethodName>;
```

## Paramètres

- `input` : valeur ou structure à parcourir.
- `methodName` : nom littéral de la méthode sans argument à appeler.

## Valeur de retour

Retourne la structure transformée. `Transformer` calcule les types de retour des méthodes et les reporte dans la structure. `CheckTransformArgument` signale certains types indéterminés ou méthodes demandant des arguments.

## Points d’attention

La méthode ciblée est appelée sans argument dès qu’elle est trouvée sur un objet. Son résultat est retourné directement, sans transformation supplémentaire. Sinon, les objets simples et les tableaux ordinaires sont parcourus récursivement. Les autres valeurs et instances sont conservées. Les propriétés symboles et non énumérables ne sont pas parcourues. Les cycles ne sont pas pris en charge.

## Voir aussi

- [DCommon.createTransformer](/fr/v1/api/lang/common/createTransformer) : réutiliser un nom de méthode.
- [DCommon.toNative](/fr/v1/api/lang/common/toNative) : utiliser la méthode `toNative`.
