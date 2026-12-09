---
title: "DCommon.createEnum | référence API Common"
description: "DCommon.createEnum construit une énumération de chaînes littérales."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "toJSON"
  link: "/fr/v1/api/lang/common/toJSON"
next:
  text: "createBuilder"
  link: "/fr/v1/api/lang/common/createBuilder"
---

# createEnum

`DCommon.createEnum` construit une énumération de chaînes accessibles par leur nom. Elle rassemble les valeurs autorisées et fournit des outils pour les vérifier et conserver leurs types littéraux.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/createEnum.ts-->
```

## Syntaxe

```ts
export function createEnum<
	const GenericValues extends AnyTuple<string>,
>(
	values: GenericValues,
): Enum<GenericValues>;
```

## Paramètres

- `values` : tuple de chaînes représentant les valeurs de l’énumération.

## Valeur de retour

Retourne un objet dont chaque valeur est accessible par une propriété de même nom. `toTuple()` retourne le tuple fourni, `has(value)` teste l’appartenance et affine le type, et `contract<Union>()` vérifie statiquement que l’union correspond exactement aux valeurs et que celles-ci sont uniques. `GetEnumValue<typeof enum>` extrait leur union.

## Points d’attention

La vérification de correspondance et d’unicité a lieu lors de l’appel typé de `contract`, pas à la création au runtime. Les noms `has`, `toTuple` et `contract` sont réservés aux méthodes de l’objet.

## Voir aussi

- [DCommon.isType](/fr/v1/api/lang/common/isType) : affiner une valeur avec un prédicat.
