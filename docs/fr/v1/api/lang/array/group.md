---
title: "DArray.group | regrouper les valeurs d’un tableau"
description: "DArray.group répartit les valeurs d’un tableau dans des groupes nommés."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "findAndSpliceReplace"
  link: "/fr/v1/api/lang/array/findAndSpliceReplace"
next:
  text: "reduce"
  link: "/fr/v1/api/lang/array/reduce"
---

# group

`DArray.group` répartit les éléments d’un tableau dans des groupes nommés. La fonction de regroupement choisit un nom et une valeur pour chaque élément. Elle peut conserver l’élément ou produire une autre valeur, comme son identifiant.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/group/index.ts-->
```

Chaque commande fournit son identifiant au groupe correspondant à son statut. Un groupe peut être absent si aucun élément ne lui est affecté.

## Syntaxe

### Signature curifiée

```ts
export function group<
	GenericArray extends readonly unknown[],
	GenericOutput extends GroupOutputResult,
>(
	theFunction: (
		element: GenericArray[number],
		params: GroupTheFunctionParams
	) => GenericOutput,
): (
	array: GenericArray
) => GroupResult<GenericOutput>;
```

### Signature directe

```ts
export function group<
	GenericElement extends unknown,
	GenericOutput extends GroupOutputResult,
>(
	array: readonly GenericElement[],
	theFunction: (
		element: GenericElement,
		params: GroupTheFunctionParams
	) => GenericOutput,
): GroupResult<GenericOutput>;
```

### Type auxiliaire

`groupOutput` construit l’association attendue par `group`. Il est disponible directement et sous le nom `output` dans les paramètres de la fonction de regroupement.

```ts
export function groupOutput<
	GenericGroupValue extends unknown,
	GenericGroupName extends string,
>(
	group: GenericGroupName,
): (
	value: GenericGroupValue,
) => GroupOutputResult<GenericGroupName, GenericGroupValue>;

export function groupOutput<
	GenericGroupValue extends unknown,
	GenericGroupName extends string,
>(
	group: GenericGroupName,
	value: GenericGroupValue,
): GroupOutputResult<GenericGroupName, GenericGroupValue>;
```

Le résultat contient les propriétés `group` et `value`. Le nom du groupe est conservé dans son type, ce qui permet d’associer des types de valeurs différents à chaque groupe.

## Paramètres

- `array` : tableau à parcourir dans l’ordre de ses indices.
- `theFunction` : fonction appelée pour chaque élément. Elle reçoit l’élément et un objet contenant son `index` et le helper `output`. Elle retourne une association entre un nom de groupe et une valeur.

## Valeur de retour

Retourne un objet sans prototype dont les propriétés sont les noms de groupes rencontrés. Chaque propriété contient les valeurs associées, dans l’ordre du tableau d’origine. Un tableau vide produit un objet sans propriété.

Les propriétés sont optionnelles car un groupe peut ne recevoir aucune valeur. Lorsqu’un groupe est présent, son type est un tuple `readonly` non vide. Le nom et le type des valeurs sont déduits des associations retournées par la fonction de regroupement.

## Exemples complémentaires

### Normaliser et regrouper des étiquettes

`innerPipe` compose les transformations utilisées pour chaque étiquette. Après suppression des espaces et passage en minuscules, `whenElse` choisit un groupe. Les formes curifiées de `groupOutput` y associent l’étiquette normalisée.

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/group/normalized.ts-->
```

## Voir aussi

- [DArray.reduce](/fr/v1/api/lang/array/reduce) : construire un résultat avec un accumulateur.
- [DArray.filter](/fr/v1/api/lang/array/filter) : sélectionner les éléments correspondant à un critère.
