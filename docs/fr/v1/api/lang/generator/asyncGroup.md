---
title: "DGenerator.asyncGroup | regrouper une séquence asynchrone"
description: "DGenerator.asyncGroup répartit les valeurs d’un itérable dans des groupes nommés."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "group"
  link: "/fr/v1/api/lang/generator/group"
next:
  text: "reduce"
  link: "/fr/v1/api/lang/generator/reduce"
---

# asyncGroup

`DGenerator.asyncGroup` accepte un itérable synchrone ou asynchrone et attend chaque résultat de la fonction de regroupement avant de passer à la valeur suivante. Pour chaque valeur, la fonction de regroupement choisit un nom et la valeur à conserver.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/asyncGroup/index.ts-->
```

Les documents arrivent progressivement depuis une source asynchrone. Pour chacun, une vérification asynchrone détermine si son identifiant rejoint le groupe `restricted` ou `public`. Un groupe peut être absent si aucun document ne lui est affecté.

## Syntaxe

### Signature curifiée

```ts
export function asyncGroup<
	GenericItem extends unknown,
	GenericOutput extends GroupOutputResult,
>(
	theFunction: (
		item: GenericItem,
		params: GroupTheFunctionParams,
	) => DCommon.MaybePromise<GenericOutput>,
): (
	asyncIterator: AsyncIterable<GenericItem> | Iterable<GenericItem>,
) => Promise<GroupResult<GenericOutput>>;
```

### Signature directe

```ts
export function asyncGroup<
	GenericItem extends unknown,
	GenericOutput extends GroupOutputResult,
>(
	asyncIterator: AsyncIterable<GenericItem> | Iterable<GenericItem>,
	theFunction: (
		item: GenericItem,
		params: GroupTheFunctionParams,
	) => DCommon.MaybePromise<GenericOutput>,
): Promise<GroupResult<GenericOutput>>;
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

- `asyncIterator` : itérable synchrone ou asynchrone à parcourir dans l’ordre de ses valeurs.
- `theFunction` : fonction appelée pour chaque valeur. Elle reçoit `item` et un objet contenant son `index`, à partir de zéro, et `output`. Elle retourne une association entre un nom de groupe et une valeur, directement ou dans une promesse.

## Valeur de retour

Retourne une promesse qui se résout en un objet sans prototype dont les propriétés sont les noms de groupes rencontrés. Chaque propriété contient les valeurs associées dans l’ordre de la source. Une source vide produit un objet sans propriété.

Les propriétés sont optionnelles car un groupe peut ne recevoir aucune valeur. Lorsqu’un groupe est présent, son type est un tuple `readonly` non vide. Les noms et les types des valeurs sont déduits des associations retournées.

## Exemples complémentaires

### Normaliser et regrouper des étiquettes

`innerPipe` compose les transformations appliquées à chaque étiquette. Après normalisation, `whenElse` choisit un groupe. Les formes curifiées de `groupOutput` associent l’étiquette au nom choisi sans ajouter de callback. La forme directe `groupOutput(nom, valeur)`, ou `output` reçu par la callback, convient pour construire une association directement.

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/asyncGroup/normalized.ts-->
```

## Voir aussi

- [DGenerator.group](/fr/v1/api/lang/generator/group) : regrouper une source synchrone.
- [DGenerator.asyncReduce](/fr/v1/api/lang/generator/asyncReduce) : construire un autre résultat avec un accumulateur.
