---
title: "DDataStructure.optional | référence API DataStructure"
description: "DDataStructure.optional : ajoute `undefined` aux valeurs acceptées par une structure."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "union"
  link: "/fr/v1/api/lang/dataStructure/union"
next:
  text: "nullable"
  link: "/fr/v1/api/lang/dataStructure/nullable"
---

# optional

`DDataStructure.optional` ajoute `undefined` aux valeurs acceptées par une structure. Dans un objet, cela permet notamment d’omettre la propriété correspondante.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/optional.ts-->
```

## Syntaxe

```ts
export function optional<
	GenericStructure extends Structure,
>(
	structure: GenericStructure,
): UnionStructure<
	(GenericStructure extends UnionStructure
		? StructureInitialValue<GenericStructure>
		: StructureValue<GenericStructure>) | undefined,
	readonly []
>;
```

## Paramètres

- `structure` : structure dont les valeurs restent acceptées.

## Valeur de retour

Retourne une `UnionStructure` qui accepte également `undefined`. `StructureValue` reflète cette possibilité dans le type.

## Points d’attention

Ce helper construit une union. Si la structure fournie est déjà une union, ses alternatives sont dépliées et ses contraintes propres ne sont pas conservées.

## Voir aussi

- [DDataStructure.nullable](/fr/v1/api/lang/dataStructure/nullable) : Accepter `null`.
- [DDataStructure.union](/fr/v1/api/lang/dataStructure/union) : Décrire d’autres alternatives.
