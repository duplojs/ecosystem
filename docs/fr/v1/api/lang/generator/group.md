---
title: "DGenerator.group - Référence API Generator"
description: "DGenerator.group répartit les valeurs d’un itérable dans des groupes nommés."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "asyncChunk"
  link: "/fr/v1/api/lang/generator/asyncChunk"
next:
  text: "asyncGroup"
  link: "/fr/v1/api/lang/generator/asyncGroup"
---

# group

`DGenerator.group` consomme un itérable synchrone pour répartir ses valeurs dans des groupes nommés. Pour chaque valeur, la fonction de regroupement choisit un nom et la valeur à conserver.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/group/index.ts-->
```

La source produit les entrées de journal progressivement. Chaque message rejoint le groupe correspondant à son niveau. Un groupe peut être absent si aucune entrée ne lui est affectée.

## Syntaxe

### Signature curifiée

```ts
export function group<
	GenericItem extends unknown,
	GenericOutput extends GroupOutputResult,
>(
	theFunction: (
		item: GenericItem,
		params: GroupTheFunctionParams,
	) => GenericOutput,
): (
	iterator: Iterable<GenericItem>,
) => GroupResult<GenericOutput>;
```

### Signature directe

```ts
export function group<
	GenericItem extends unknown,
	GenericOutput extends GroupOutputResult,
>(
	iterator: Iterable<GenericItem>,
	theFunction: (
		item: GenericItem,
		params: GroupTheFunctionParams,
	) => GenericOutput,
): GroupResult<GenericOutput>;
```

### Type auxiliaire

`groupOutput` construit l’association attendue. Il est aussi fourni sous le nom `output` à la fonction de regroupement.

```ts
export function groupOutput<
	const GenericGroupName extends string,
	GenericGroupValue extends unknown,
>(
	group: GenericGroupName,
): (value: GenericGroupValue) => GroupOutputResult<GenericGroupName, GenericGroupValue>;

export function groupOutput<
	const GenericGroupName extends string,
	GenericGroupValue extends unknown,
>(
	group: GenericGroupName,
	value: GenericGroupValue,
): GroupOutputResult<GenericGroupName, GenericGroupValue>;
```

Cette association contient `group` et `value`. Le nom littéral et le type de la valeur sont conservés, ce qui permet de distinguer les types associés aux différents groupes.

## Paramètres

- `iterator` : itérable synchrone à parcourir dans l’ordre de ses valeurs.
- `theFunction` : fonction appelée pour chaque valeur. Elle reçoit `item` et un objet contenant son `index`, à partir de zéro, et `output`. Elle retourne une association entre un nom de groupe et une valeur.

## Valeur de retour

Retourne un objet sans prototype dont les propriétés sont les noms de groupes rencontrés. Chaque propriété contient les valeurs associées dans l’ordre de la source. Une source vide produit un objet sans propriété.

Les propriétés sont optionnelles car un groupe peut ne recevoir aucune valeur. Lorsqu’un groupe est présent, son type est un tuple `readonly` non vide. Les noms et les types des valeurs sont déduits des associations retournées.

## Exemples complémentaires

### Normaliser et regrouper des étiquettes

`innerPipe` compose les transformations appliquées à chaque étiquette. Après normalisation, `whenElse` choisit un groupe. Les formes curifiées de `groupOutput` associent l’étiquette au nom choisi sans ajouter de callback. La forme directe `groupOutput(nom, valeur)`, ou `output` reçu par la callback, convient pour construire une association directement.

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/group/normalized.ts-->
```

## Voir aussi

- [DGenerator.asyncGroup](/fr/v1/api/lang/generator/asyncGroup) : regrouper une source ou effectuer un traitement asynchrone.
- [DGenerator.reduce](/fr/v1/api/lang/generator/reduce) : construire un autre résultat avec un accumulateur.
