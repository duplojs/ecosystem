---
title: "DEither.rewriteInformation | renommer les informations"
description: "DEither.rewriteInformation permet de renommer les informations."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "keepAsRightSelection"
  link: "/fr/v1/api/lang/either/keepAsRightSelection"
next:
  text: "extractErrorInLeft"
  link: "/fr/v1/api/lang/either/extractErrorInLeft"
---

# rewriteInformation

`DEither.rewriteInformation` adapte le vocabulaire d’un résultat en renommant certaines informations, sans changer son statut ni sa valeur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/rewriteInformation.ts-->
```

## Syntaxe

Les signatures suivantes sont synthétiques. Le type de retour nommé représente le calcul décrit dans la section Valeur de retour.

### Signature curifiée

```ts
export function rewriteInformation<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericMatcher extends ComputeMatcher<GenericInput>,
>(
	matcher: GenericMatcher & ForbiddenMoreKey<GenericInput, GenericMatcher> & DObject.ForbiddenUndefinedProps<GenericMatcher>,
): (
	input: GenericInput,
) => ComputeResult<GenericInput, GenericMatcher>;
```

### Signature directe

```ts
export function rewriteInformation<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericMatcher extends ComputeMatcher<GenericInput>,
>(
	input: GenericInput,
	matcher: GenericMatcher & ForbiddenMoreKey<GenericInput, GenericMatcher> & DObject.ForbiddenUndefinedProps<GenericMatcher>,
): ComputeResult<GenericInput, GenericMatcher>;
```

Ici, `Either` désigne une union de `Right` et de `Left`.

## Paramètres

- `input` : résultat à adapter ou autre valeur à transmettre.
- `matcher` : correspondance partielle entre les informations possibles et leurs nouveaux noms. Les clés étrangères et les valeurs `undefined` sont interdites par le typage.

## Valeur de retour

Retourne un nouvel `Either` avec la nouvelle information lorsque celle de l’entrée figure dans `matcher`. Le statut `Right` ou `Left` et la valeur sont conservés. Une information absente du mapping ou une entrée qui n’est pas un `Either` est transmise sans modification.

Le type de retour remplace les informations ciblées dans chaque variante et conserve les autres variantes. Les noms littéraux fournis sont reflétés dans le type.

## Voir aussi

- [DEither.hasInformation](/fr/v1/api/lang/either/hasInformation) : reconnaître une information après adaptation.
- [DEither.keepAsRightByInformation](/fr/v1/api/lang/either/keepAsRightByInformation) : modifier le statut selon l’information.
