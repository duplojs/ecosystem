---
title: "DEither.extractErrorInLeft | extraire des erreurs d’un Left"
description: "DEither.extractErrorInLeft permet de extraire des erreurs d’un Left."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "rewriteInformation"
  link: "/fr/v1/api/lang/either/rewriteInformation"
next:
  text: "expect"
  link: "/fr/v1/api/lang/either/expect"
---

# extractErrorInLeft

`DEither.extractErrorInLeft` sépare certaines erreurs DuploJS contenues dans un `Left` en utilisant leur identifiant comme information. Cela permet de traiter chaque erreur par son information.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/extractErrorInLeft.ts-->
```

## Syntaxe

Les signatures suivantes sont synthétiques. Le type de retour nommé représente le calcul décrit dans la section Valeur de retour.

### Signature curifiée

```ts
export function extractErrorInLeft<
	GenericInput extends unknown,
	GenericErrorIdentifier extends ErrorIdentifier<GenericInput>,
>(
	errorIdentifier: GenericErrorIdentifier | GenericErrorIdentifier[],
): (
	input: GenericInput,
) => ExtractErrorInLeftOutput<GenericInput, GenericErrorIdentifier>;
```

### Signature directe

```ts
export function extractErrorInLeft<
	GenericInput extends unknown,
	GenericErrorIdentifier extends ErrorIdentifier<GenericInput>,
>(
	input: GenericInput,
	errorIdentifier: GenericErrorIdentifier | GenericErrorIdentifier[],
): ExtractErrorInLeftOutput<GenericInput, GenericErrorIdentifier>;
```

## Paramètres

- `input` : valeur pouvant contenir un `Left` dont la valeur est une erreur DuploJS.
- `errorIdentifier` : identifiant ou tableau d’identifiants à extraire. Le typage limite ces identifiants à ceux des erreurs DuploJS présentes dans les `Left` possibles de l’entrée.

## Valeur de retour

Retourne un nouveau `Left` dont l’information est l’identifiant de l’erreur lorsque l’entrée est un `Left` contenant une erreur DuploJS sélectionnée. La valeur reste la même erreur.

Un `Right`, une valeur non `Either`, un `Left` sans erreur DuploJS sélectionnée ou une erreur d’un autre identifiant est transmis sans modification. Le type de retour sépare les erreurs sélectionnées en variantes `Left` distinctes et conserve les erreurs restantes sous leur information initiale.

## Voir aussi

- [DEither.hasInformation](/fr/v1/api/lang/either/hasInformation) : distinguer les erreurs extraites par leur information.
- [DEither.matchInformation](/fr/v1/api/lang/either/matchInformation) : traiter les variantes par information.
