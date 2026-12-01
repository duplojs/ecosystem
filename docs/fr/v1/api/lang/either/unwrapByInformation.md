---
title: "DEither.unwrapByInformation | extraire selon une information"
description: "DEither.unwrapByInformation extrait la valeur des résultats portant une information ciblée et transmet les autres entrées inchangées."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "unwrapLeft"
  link: "/fr/v1/api/lang/either/unwrapLeft"
next:
  text: "unwrapSelection"
  link: "/fr/v1/api/lang/either/unwrapSelection"
---

# unwrapByInformation

Extrait la valeur des résultats portant une information ciblée et transmet les autres entrées inchangées.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/unwrapByInformation.ts-->
```

## Syntaxe

Les signatures suivantes sont synthétiques. `Either` désigne une union de `Right` et de `Left`. `UnwrappedByInformation` représente le calcul du type décrit dans la valeur de retour.

### Signature curifiée

```ts
export function unwrapByInformation<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericInformation extends (
		GenericInput extends Either ? GetInformation<GenericInput> : never
	),
>(
	information: GenericInformation | GenericInformation[],
): (
	input: GenericInput,
) => UnwrappedByInformation<GenericInput, GenericInformation>;
```

### Signature directe

```ts
export function unwrapByInformation<
	GenericInput extends Either | DCommon.AnyValue,
	GenericInformation extends (
		GenericInput extends Either ? GetInformation<GenericInput> : never
	),
>(
	input: GenericInput,
	information: GenericInformation | GenericInformation[],
): UnwrappedByInformation<GenericInput, GenericInformation>;
```

## Paramètres

- `input` : résultat ou autre valeur à examiner.
- `information` : information à extraire ou tableau d’informations. Les informations doivent appartenir aux variantes possibles de `input`.

## Valeur de retour

Si l’information de `input` correspond à une des informations demandées, retourne sa valeur contenue. Sinon, retourne `input` inchangé.

Le type de retour réunit les valeurs des variantes ciblées et les variantes non ciblées. La forme curifiée retourne une fonction utilisable dans un `pipe`.

## Voir aussi

- [DEither.unwrapSelection](/fr/v1/api/lang/either/unwrapSelection) : choisir les informations à extraire avec un objet.
