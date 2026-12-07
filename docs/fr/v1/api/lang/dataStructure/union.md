---
title: "DDataStructure.union | référence API DataStructure"
description: "DDataStructure.union : combine plusieurs structures pour décrire les différentes formes possibles d’une donnée."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "record"
  link: "/fr/v1/api/lang/dataStructure/record"
next:
  text: "optional"
  link: "/fr/v1/api/lang/dataStructure/optional"
---

# union

`DDataStructure.union` combine plusieurs structures pour décrire les différentes formes possibles d’une donnée. Une valeur convient lorsqu’une des alternatives et les contraintes de l’union sont satisfaites.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/union/index.ts-->
```

## Syntaxe

```ts
export function union<
	GenericValues extends DCommon.AnyTuple<Structure>,
	const GenericConstraints extends readonly Constraint<
		StructureValue<GenericValues[number]>
	>[] = readonly [],
>(
	values: GenericValues,
	constraints?: GenericConstraints,
): NoInfer<UnionStructure<
	StructureValue<GenericValues[number]>,
	readonly [...GenericConstraints]
>>;
```

## Paramètres

- `values` : tuple non vide de structures alternatives, dans l’ordre où elles doivent être essayées.
- `constraints` : contraintes appliquées à la valeur de l’union. Aucune par défaut.

## Valeur de retour

Retourne une `UnionStructure`. `StructureValue` extrait l’union TypeScript des valeurs décrites par les alternatives, éventuellement affinée par les contraintes.

## Points d’attention

Les alternatives sont essayées dans l’ordre jusqu’au premier succès. Si aucune ne réussit, `check` retourne une erreur contenant les issues des alternatives. Pour `parse`, la première reconstruction réussie détermine la valeur produite. L’ordre peut donc changer le résultat lorsque plusieurs alternatives acceptent la même entrée. Les contraintes de l’union sont ensuite vérifiées sur ce résultat.

Les unions imbriquées et les structures différées utilisées directement comme alternatives sont dépliées. Les contraintes portées par une union imbriquée ne sont alors pas conservées comme contraintes de cette alternative. Placez les règles sur les structures qui la composent ou sur l’union finale.

## Exemples complémentaires

### Décrire des objets discriminés

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/union/variants.ts-->
```

### Parser une entrée avec des propriétés supplémentaires

La donnée décrit une livraison et contient aussi un identifiant de requête qui ne fait pas partie du contrat. `check` la refuse. `parse` essaie les deux formes et reconstruit la livraison sans cette propriété supplémentaire.

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/union/order.ts-->
```

## Voir aussi

- [DDataStructure.object](/fr/v1/api/lang/dataStructure/object) : Décrire chaque forme d’objet.
- [DDataStructure.optional](/fr/v1/api/lang/dataStructure/optional) : Ajouter la possibilité `undefined`.
- [DDataStructure.nullable](/fr/v1/api/lang/dataStructure/nullable) : Ajouter la possibilité `null`.
