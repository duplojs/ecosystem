---
title: "DEither.keepAsRightSelection | reclasser avec une sélection"
description: "DEither.keepAsRightSelection permet de reclasser avec une sélection."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "keepAsRightByInformation"
  link: "/fr/v1/api/lang/either/keepAsRightByInformation"
next:
  text: "rewriteInformation"
  link: "/fr/v1/api/lang/either/rewriteInformation"
---

# keepAsRightSelection

`DEither.keepAsRightSelection` reclasse chaque issue en `Right` ou `Left` selon une sélection exhaustive de ses informations.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/keepAsRightSelection.ts-->
```

## Syntaxe

Les signatures suivantes sont synthétiques. Le type de retour nommé représente le calcul décrit dans la section Valeur de retour.

### Signature curifiée

```ts
export function keepAsRightSelection<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericSelector extends Record<
		GetInformation<Extract<GenericInput, Either>>,
		boolean
	>,
>(
	selector: GenericSelector & ForbiddenMoreKey<GenericInput, GenericSelector>,
): (
	input: GenericInput,
) => Reclassified<GenericInput, GenericSelector>;
```

### Signature directe

```ts
export function keepAsRightSelection<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericSelector extends Record<
		GetInformation<Extract<GenericInput, Either>>,
		boolean
	>,
>(
	input: GenericInput,
	selector: GenericSelector & ForbiddenMoreKey<GenericInput, GenericSelector>,
): Reclassified<GenericInput, GenericSelector>;
```

Ici, `Either` désigne une union de `Right` et de `Left`.

## Paramètres

- `input` : résultat à reclasser ou autre valeur à transmettre.
- `selector` : objet associant chaque information possible à un booléen. `true` retient l’issue à droite et `false` la place à gauche. Le typage exige toutes les informations possibles et interdit les clés supplémentaires.

## Valeur de retour

Retourne le résultat avec la même information et la même valeur. Une sélection à `true` donne un `Right` et une sélection à `false` donne un `Left`. Une valeur qui n’est pas un `Either` est transmise telle quelle. Si le statut change, un nouveau résultat est créé.

Le type de retour reclasse les variantes selon les valeurs littérales du sélecteur. Une propriété typée seulement `boolean` est traitée comme sélectionnée par le calcul de type, alors que le statut runtime dépend de sa valeur effective. Privilégiez des booléens littéraux pour conserver une correspondance précise.

## Voir aussi

- [DEither.keepAsRightByInformation](/fr/v1/api/lang/either/keepAsRightByInformation) : retenir les informations voulues sans énumérer les autres.
- [DEither.isSelected](/fr/v1/api/lang/either/isSelected) : tester une sélection sans reclasser le résultat.
