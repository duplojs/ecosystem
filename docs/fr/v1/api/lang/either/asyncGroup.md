---
title: "DEither.asyncGroup | regrouper des résultats asynchrones"
description: "DEither.asyncGroup attend les résultats et retourne leurs valeurs ou le premier Left."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "group"
  link: "/fr/v1/api/lang/either/group"
next:
  text: "keepAsRightByInformation"
  link: "/fr/v1/api/lang/either/keepAsRightByInformation"
---

# asyncGroup

Attend et regroupe séquentiellement des résultats synchrones ou asynchrones, en s’arrêtant au premier `Left`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/asyncGroup/index.ts-->
```

La promesse du résultat utilisateur est déjà créée. La recherche du panier ne commence qu’après sa résolution en `Right`. Si elle résout vers un `Left`, les getters suivants ne sont pas appelés.

## Syntaxe

La signature est synthétique. `Either` désigne une union de `Right` et de `Left`. `AsyncGroupOutput` représente le calcul du type de retour.

```ts
export function asyncGroup<
	const GenericGroup extends (
		| Record<string, DCommon.MayBeGetter<DCommon.MaybePromise<Either>>>
		| readonly DCommon.MayBeGetter<DCommon.MaybePromise<Either>>[]
	),
>(
	group: GenericGroup,
): AsyncGroupOutput<GenericGroup>;
```

## Paramètres

- `group` : objet ou tableau de résultats ou de promesses de résultats. Chaque entrée peut aussi être une fonction sans argument qui produit un résultat ou une promesse de résultat. Les entrées sont parcourues dans l’ordre du tableau ou d’énumération des propriétés de l’objet.

## Valeur de retour

Retourne une `Promise` qui résout vers le premier `Left` rencontré. Si toutes les entrées sont des `Right`, elle résout vers un `Success` contenant leurs valeurs déballées, dans un objet de mêmes clés ou un tableau de même ordre.

Le type conserve les clés de l’objet ou les positions du tuple et réunit les `Left` possibles. Il retire le modificateur `readonly` du conteneur produit. Un tableau ou un objet vide produit un `Success` contenant un conteneur vide.

## Points d’attention

Les getters sont appelés à la demande. Après un `Left`, les getters suivants ne sont pas exécutés. Les résultats et les promesses déjà créés avant l’appel ne peuvent pas être annulés. Les getters sont attendus un par un, ils ne sont pas lancés en parallèle. Une promesse rejetée ou une exception provoque le rejet de la promesse retournée.

## Exemples complémentaires

### Regrouper un tuple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/asyncGroup/tuple.ts-->
```

## Voir aussi

- [DEither.group](/fr/v1/api/lang/either/group) : regrouper des résultats synchrones.
- [DEither.rightAsyncPipe](/fr/v1/api/lang/either/rightAsyncPipe) : poursuivre un traitement à partir des valeurs regroupées.
