---
title: "DEither.group | regrouper des résultats"
description: "DEither.group regroupe les valeurs des Right ou retourne le premier Left."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "rightAsyncPipe"
  link: "/fr/v1/api/lang/either/rightAsyncPipe"
next:
  text: "asyncGroup"
  link: "/fr/v1/api/lang/either/asyncGroup"
---

# group

Regroupe des résultats synchrones en s’arrêtant au premier `Left`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/group/index.ts-->
```

Le produit est déjà disponible et les deux autres résultats sont obtenus à la demande. Si le produit ou la quantité produit un `Left`, les getters suivants ne sont pas appelés.

## Syntaxe

La signature est synthétique. `Either` désigne une union de `Right` et de `Left`. `ComputeResult` représente le calcul du type de retour.

```ts
export function group<
	const GenericGroup extends (
		| Record<string, DCommon.MayBeGetter<Either>>
		| readonly DCommon.MayBeGetter<Either>[]
	),
>(
	group: GenericGroup,
): ComputeResult<GenericGroup>;
```

## Paramètres

- `group` : objet ou tableau de résultats. Chaque entrée peut aussi être une fonction sans argument qui produit un résultat. Les entrées sont parcourues dans l’ordre du tableau ou d’énumération des propriétés de l’objet.

## Valeur de retour

Retourne le premier `Left` rencontré. Si toutes les entrées sont des `Right`, retourne un `Success` contenant leurs valeurs déballées, dans un objet de mêmes clés ou un tableau de même ordre.

Le type conserve les clés de l’objet ou les positions du tuple et réunit les `Left` possibles. Il retire le modificateur `readonly` du conteneur produit. Un tableau ou un objet vide produit un `Success` contenant un conteneur vide.

## Points d’attention

Les getters sont appelés à la demande. Après un `Left`, les getters suivants ne sont pas exécutés. Les résultats déjà créés avant l’appel ne peuvent pas être annulés.

## Exemples complémentaires

### Regrouper un tuple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/group/tuple.ts-->
```

## Voir aussi

- [DEither.asyncGroup](/fr/v1/api/lang/either/asyncGroup) : attendre et regrouper des résultats synchrones ou asynchrones.
- [DEither.rightPipe](/fr/v1/api/lang/either/rightPipe) : poursuivre un traitement à partir des valeurs regroupées.
