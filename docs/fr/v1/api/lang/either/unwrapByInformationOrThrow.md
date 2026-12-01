---
title: "DEither.unwrapByInformationOrThrow | extraire selon une information ou lever une exception"
description: "DEither.unwrapByInformationOrThrow extrait la valeur d’un résultat portant une information ciblée ou lève une exception si l’entrée ne correspond pas."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "unwrapLeftOrThrow"
  link: "/fr/v1/api/lang/either/unwrapLeftOrThrow"
next:
  text: "unwrapSelectionOrThrow"
  link: "/fr/v1/api/lang/either/unwrapSelectionOrThrow"
---

# unwrapByInformationOrThrow

Extrait la valeur d’un résultat portant une information ciblée ou lève une exception si l’entrée ne correspond pas.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/unwrapByInformationOrThrow.ts-->
```

## Syntaxe

Les signatures suivantes sont synthétiques. `Either` désigne une union de `Right` et de `Left`. `SelectedValue` représente le calcul des valeurs correspondant aux informations ciblées.

### Signature curifiée

```ts
export function unwrapByInformationOrThrow<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericInformation extends (
		GenericInput extends Either ? GetInformation<GenericInput> : never
	),
>(
	information: GenericInformation | GenericInformation[],
): (
	input: GenericInput,
) => SelectedValue<GenericInput, GenericInformation>;
```

### Signature directe

```ts
export function unwrapByInformationOrThrow<
	GenericInput extends Either | DCommon.AnyValue,
	GenericInformation extends (
		GenericInput extends Either ? GetInformation<GenericInput> : never
	),
>(
	input: GenericInput,
	information: GenericInformation | GenericInformation[],
): SelectedValue<GenericInput, GenericInformation>;
```

## Paramètres

- `input` : résultat ou autre valeur à examiner.
- `information` : information attendue ou tableau d’informations acceptées. Les informations doivent appartenir aux variantes possibles de `input`.

## Valeur de retour

Si l’entrée porte une valeur et une information présente dans `information`, retourne la valeur contenue. Sinon, lève `DEither.HasNotInformationError`. Ses propriétés `value` et `information` contiennent respectivement l’entrée et les informations attendues.

Le type de retour réunit uniquement les valeurs des variantes dont l’information est ciblée. La forme curifiée retourne une fonction utilisable dans un `pipe`.

## Voir aussi

- [DEither.unwrapByInformation](/fr/v1/api/lang/either/unwrapByInformation) : transmettre les entrées dont l’information ne correspond pas.
