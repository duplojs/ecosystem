---
title: "DDataStructure.nullable | référence API DataStructure"
description: "DDataStructure.nullable : ajoute `null` aux valeurs acceptées par une structure."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "optional"
  link: "/fr/v1/api/lang/dataStructure/optional"
next:
  text: "lazy"
  link: "/fr/v1/api/lang/dataStructure/lazy"
---

# nullable

`DDataStructure.nullable` ajoute `null` aux valeurs acceptées par une structure. Cette possibilité est distincte de `undefined` et ne rend pas une propriété facultative.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/nullable.ts-->
```

## Syntaxe

```ts
export function nullable<
	GenericStructure extends Structure,
>(
	structure: GenericStructure,
): UnionStructure<
	(GenericStructure extends UnionStructure
		? StructureInitialValue<GenericStructure>
		: StructureValue<GenericStructure>) | null,
	readonly []
>;
```

## Paramètres

- `structure` : structure dont les valeurs restent acceptées.

## Valeur de retour

Retourne une `UnionStructure` qui accepte également `null`. `StructureValue` reflète cette possibilité dans le type.

## Points d’attention

Ce helper construit une union. Si la structure fournie est déjà une union, ses alternatives sont dépliées et ses contraintes propres ne sont pas conservées.

## Voir aussi

- [DDataStructure.optional](/fr/v1/api/lang/dataStructure/optional) : Accepter `undefined`.
- [DDataStructure.union](/fr/v1/api/lang/dataStructure/union) : Décrire d’autres alternatives.
