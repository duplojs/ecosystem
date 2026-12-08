---
title: "DPattern.matchWithError | discriminer par identité"
description: "DPattern.matchWithError sélectionne des traitements pour une union d’erreurs DuploJS identifiées."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "matchWithFactOtherwise"
  link: "/fr/v1/api/lang/pattern/matchWithFactOtherwise"
next:
  text: "matchWithErrorOtherwise"
  link: "/fr/v1/api/lang/pattern/matchWithErrorOtherwise"
---

# matchWithError

`DPattern.matchWithError` sélectionne un traitement pour chaque cas selon l’identifiant porté par `DCommon.duploJSErrorKind`.

Une `DuploJSError` est une erreur JavaScript enrichie d’un identifiant DuploJS. `DuploJSError.parentClass` permet de définir une classe avec cet identifiant et éventuellement une cause typée. La sélection utilise cet identifiant, pas le nom de classe ni le message. TypeScript exige une branche pour chaque identifiant de l’union et refuse les clés étrangères. Chaque callback reçoit la variante associée à sa clé.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/matchWithError.ts-->
```

L’opération peut retourner une adresse invalide ou une erreur d’infrastructure. Les classes déclarent leurs identifiants avec `parentClass`.

## Syntaxe

Ces signatures synthétiques omettent les calculs internes de contrôle des clés et d’inférence. `RequireSimpleIdentifier` représente ici une contrainte synthétique imposant des identifiants littéraux simples. Ce nom ne désigne pas un type public. Les clés étrangères sont refusées. Dans un `pipe`, placer l’appel curifié directement dans l’étape pour inférer ses types depuis l’entrée.

### Signature curifiée

```ts
export function matchWithError<
	GenericInput extends DCommon.DuploJSError,
	GenericMatcher extends Matcher<GenericInput>,
>(
	matcher: GenericMatcher,
): (
	input: GenericInput & RequireSimpleIdentifier<GenericInput>,
) => ReturnType<
	Extract<
		GenericMatcher[keyof GenericMatcher],
		DCommon.AnyFunction,
	>,
>;
```

### Signature directe

```ts
export function matchWithError<
	GenericInput extends DCommon.DuploJSError,
	GenericMatcher extends Matcher<GenericInput>,
>(
	input: GenericInput & RequireSimpleIdentifier<GenericInput>,
	matcher: GenericMatcher,
): ReturnType<
	Extract<
		GenericMatcher[keyof GenericMatcher],
		DCommon.AnyFunction,
	>,
>;
```

### Type auxiliaire

```ts
type Matcher<
	GenericInput extends DCommon.DuploJSError,
> = {
	[
		Error in GenericInput as DKind.GetValue<
			typeof DCommon.duploJSErrorKind,
			Error,
		>
	]: (value: Error) => unknown;
};
```

## Paramètres

- `input` : erreur DuploJS ou union de variantes dont les identifiants sont des chaînes littérales simples. Dans la forme curifiée, la valeur est transmise à la fonction retournée.
- `matcher` : objet associant chaque identifiant possible à un callback. Chaque callback reçoit la variante correspondante.

## Valeur de retour

Retourne le résultat du callback choisi. Son type est l’union des types retournés par les branches. La forme curifiée retourne une fonction attendant `input`.

## Points d’attention

Les identifiants et la couverture sont vérifiés par TypeScript. Un identifiant typé seulement comme `string` ne suffit pas. Un `Error` natif seul ne porte pas le kind requis, même si une `DuploJSError` est aussi une instance de `Error`.

## Voir aussi

- [DPattern.matchWithErrorOtherwise](/fr/v1/api/lang/pattern/matchWithErrorOtherwise) : prévoir un traitement commun pour les autres variantes.
- [DEither.error](/fr/v1/api/lang/either/error) : représenter une erreur dans un résultat `Left`.
