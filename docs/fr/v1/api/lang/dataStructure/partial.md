---
title: "DDataStructure.partial | référence API DataStructure"
description: "DDataStructure.partial : Construit une structure objet dont toutes les propriétés immédiates sont optionnelles."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "extend"
  link: "/fr/v1/api/lang/dataStructure/extend"
next:
  text: "required"
  link: "/fr/v1/api/lang/dataStructure/required"
---

# partial

`DDataStructure.partial` construit une structure objet dont toutes les propriétés immédiates sont optionnelles. Elle permet par exemple de décrire les champs transmis pour une mise à jour.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/partial/index.ts-->
```

## Syntaxe

```ts
export function partial<
	GenericObjectStructure extends ObjectStructure,
	GenericObjectStructureValue extends StructureInitialValue<GenericObjectStructure>,
>(
	structure: GenericObjectStructure,
): ObjectStructure<
	{
		readonly [Prop in keyof GenericObjectStructureValue]?: (
			| GenericObjectStructureValue[Prop]
			| undefined
		)
	},
	readonly []
>;
```

## Paramètres

- `structure` : structure objet à adapter.

## Valeur de retour

Retourne une nouvelle `ObjectStructure` dont les propriétés acceptent aussi `undefined`. `StructureValue` expose ces propriétés comme facultatives.

## Points d’attention

La structure d’origine reste inchangée. La transformation construit un nouveau contrat et ne transforme aucune donnée. `partial` agit uniquement sur les propriétés immédiates de l’objet. Il ne modifie pas les propriétés des objets imbriqués et ne permet pas de sélectionner des propriétés. Pour une sélection, définir les propriétés concernées avec `optional` ou les remplacer avec `extend`. Les contraintes appliquées à l’objet entier ne sont pas reprises. Les contraintes des structures de propriétés conservées restent actives, mais celles d’une union reconstruite ou d’une structure différée résolue ne sont pas reprises.

## Exemples complémentaires

### Propriétés imbriquées

La propriété `contact` devient optionnelle, mais sa propriété `email` reste obligatoire lorsque `contact` est présent.

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/partial/nested.ts-->
```

## Voir aussi

- [DDataStructure.optional](/fr/v1/api/lang/dataStructure/optional) : rendre une propriété optionnelle.
- [DDataStructure.required](/fr/v1/api/lang/dataStructure/required) : retirer l’optionnalité.
