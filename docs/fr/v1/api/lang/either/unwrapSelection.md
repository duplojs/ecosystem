---
title: "DEither.unwrapSelection | extraire une sélection"
description: "DEither.unwrapSelection extrait la valeur des variantes dont l’information est associée à `true` dans une sélection et transmet les autres entrées inchangées."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "unwrapByInformation"
  link: "/fr/v1/api/lang/either/unwrapByInformation"
next:
  text: "unwrapOr"
  link: "/fr/v1/api/lang/either/unwrapOr"
---

# unwrapSelection

Extrait la valeur des variantes dont l’information est associée à `true` dans une sélection et transmet les autres entrées inchangées.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/unwrapSelection.ts-->
```

## Syntaxe

Les signatures suivantes sont synthétiques. `Either` désigne une union de `Right` et de `Left`. `ForbiddenMoreKey` interdit les clés supplémentaires et `UnwrappedSelection` représente le calcul du type de retour décrit ci-dessous.

### Signature curifiée

```ts
export function unwrapSelection<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericSelector extends Record<
		GetInformation<Extract<GenericInput, Either>>,
		boolean,
	>,
>(
	selector: GenericSelector & ForbiddenMoreKey<GenericInput, GenericSelector>,
): (
	input: GenericInput,
) => UnwrappedSelection<GenericInput, GenericSelector>;
```

### Signature directe

```ts
export function unwrapSelection<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericSelector extends Record<
		GetInformation<Extract<GenericInput, Either>>,
		boolean,
	>,
>(
	input: GenericInput,
	selector: GenericSelector & ForbiddenMoreKey<GenericInput, GenericSelector>,
): UnwrappedSelection<GenericInput, GenericSelector>;
```

## Paramètres

- `input` : résultat ou autre valeur à examiner.
- `selector` : objet associant chaque information possible à un booléen. Le type impose toutes les informations et interdit les clés supplémentaires. Un booléen indéterminé peut sélectionner la variante à l’exécution.

## Valeur de retour

Si l’information de `input` est associée à `true`, retourne sa valeur contenue. Sinon, retourne `input` inchangé, notamment pour une entrée sans information ou sans valeur.

Le type de retour réunit les valeurs des variantes sélectionnées et les entrées non sélectionnées. Avec un booléen indéterminé, les deux possibilités sont conservées. La forme curifiée retourne une fonction utilisable dans un `pipe`.

## Voir aussi

- [DEither.unwrapByInformation](/fr/v1/api/lang/either/unwrapByInformation) : cibler une ou plusieurs informations avec leur nom.
