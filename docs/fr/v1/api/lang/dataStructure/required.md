---
title: "DDataStructure.required | référence API DataStructure"
description: "DDataStructure.required : Construit une structure objet dont les propriétés immédiates ne sont plus optionnelles lorsque leur structure propose une alternative `undefined`."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "partial"
  link: "/fr/v1/api/lang/dataStructure/partial"
next:
  text: "greaterThan"
  link: "/fr/v1/api/lang/dataStructure/greaterThan"
---

# required

`DDataStructure.required` construit une structure objet dont les propriétés immédiates ne sont plus optionnelles lorsque leur structure propose une alternative `undefined`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/required/index.ts-->
```

## Syntaxe

```ts
export function required<
	GenericObjectStructure extends ObjectStructure,
	GenericObjectStructureValue extends StructureInitialValue<GenericObjectStructure>,
>(
	structure: GenericObjectStructure,
): ObjectStructure<
	{
		readonly [Prop in keyof GenericObjectStructureValue]-?: DCommon.IsEqual<
			GenericObjectStructureValue[Prop],
			undefined
		> extends true
			? undefined
			: Exclude<GenericObjectStructureValue[Prop], undefined>
	},
	readonly []
>;
```

## Paramètres

- `structure` : structure objet à adapter.

## Valeur de retour

Retourne une nouvelle `ObjectStructure`. Pour chaque propriété, une alternative `undefined` est retirée et les autres alternatives sont conservées. Si la structure représente uniquement `undefined`, elle reste inchangée.

## Points d’attention

La structure d’origine reste inchangée. La transformation construit un nouveau contrat et ne transforme aucune donnée. `required` agit uniquement sur les propriétés immédiates de l’objet. Il ne modifie pas les propriétés des objets imbriqués et ne permet pas de sélectionner des propriétés. Pour une sélection, redéfinir les propriétés concernées avec `extend`. Les contraintes appliquées à l’objet entier ne sont pas reprises. Les contraintes des structures de propriétés conservées restent actives, mais celles d’une union reconstruite ou d’une structure différée résolue ne sont pas reprises.

## Exemples complémentaires

### Propriétés imbriquées

La propriété `author` devient obligatoire, mais sa propriété `name` reste optionnelle.

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/required/nested.ts-->
```

## Voir aussi

- [DDataStructure.partial](/fr/v1/api/lang/dataStructure/partial) : rendre les propriétés optionnelles.
- [DDataStructure.extend](/fr/v1/api/lang/dataStructure/extend) : remplacer certaines propriétés.
