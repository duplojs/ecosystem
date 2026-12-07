---
title: "DDataStructure.extend | référence API DataStructure"
description: "DDataStructure.extend : Construit une structure objet à partir d’une structure existante en ajoutant ou remplaçant des propriétés."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "unwrapLazy"
  link: "/fr/v1/api/lang/dataStructure/unwrapLazy"
next:
  text: "partial"
  link: "/fr/v1/api/lang/dataStructure/partial"
---

# extend

`DDataStructure.extend` construit une structure objet à partir d’une structure existante en ajoutant ou remplaçant des propriétés.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/extend/index.ts-->
```

## Syntaxe

```ts
export function extend<
	GenericObjectStructure extends ObjectStructure,
	GenericShape extends ShapeObjectStructure,
>(
	structure: GenericObjectStructure,
	shape: GenericShape,
): ObjectStructure<
	DObject.Assign<
		Extract<StructureInitialValue<GenericObjectStructure>, object>,
		ShapeObjectStructureValue<GenericShape>
	>,
	readonly []
>;
```

## Paramètres

- `structure` : structure objet servant de base.
- `shape` : propriétés à ajouter, associées à leurs structures. Une clé existante est remplacée par la nouvelle définition.

## Valeur de retour

Retourne une nouvelle `ObjectStructure`. Son type combine les propriétés de départ et celles de `shape`, qui prennent priorité en cas de conflit.

## Points d’attention

La structure d’origine reste inchangée. La transformation construit un nouveau contrat et ne transforme aucune donnée.

`extend` agit uniquement sur les propriétés immédiates de l’objet. Il ne fusionne pas les propriétés d’un objet imbriqué avec celles d’une nouvelle définition. Pour modifier ce contrat imbriqué, il faut fournir une nouvelle structure pour la propriété concernée. La propriété `definition.shape` expose les structures sous un type générique et ne conserve pas le type précis de chaque clé.

Les contraintes appliquées à l’objet entier ne sont pas reprises. Les structures des propriétés conservées gardent leurs propres contraintes.

## Exemples complémentaires

### Redéfinir une propriété

La nouvelle structure remplace la définition de `role` par un littéral, sans modifier la structure de départ.

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/extend/override.ts-->
```

## Voir aussi

- [DDataStructure.object](/fr/v1/api/lang/dataStructure/object) : construire la structure de départ.
- [DDataStructure.partial](/fr/v1/api/lang/dataStructure/partial) : rendre ses propriétés optionnelles.
