---
title: "DPattern.matchWithErrorOtherwise | discriminer par identité"
description: "DPattern.matchWithErrorOtherwise sélectionne des traitements pour une union d’erreurs DuploJS identifiées."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "matchWithError"
  link: "/fr/v1/api/lang/pattern/matchWithError"
next:
  text: "Pattern"
  link: "/fr/v1/api/lang/pattern/"
---

# matchWithErrorOtherwise

`DPattern.matchWithErrorOtherwise` sélectionne certains cas par l’identifiant porté par `DCommon.duploJSErrorKind` et confie les autres à un traitement commun.

Une `DuploJSError` est une erreur JavaScript enrichie d’un identifiant DuploJS. `DuploJSError.parentClass` permet de définir une classe avec cet identifiant et éventuellement une cause typée. La sélection utilise cet identifiant, pas le nom de classe ni le message. Contrairement à `matchWithError`, cette variante ne demande pas de branche pour chaque identifiant. Le callback `otherwise` reçoit les variantes restantes.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/matchWithErrorOtherwise.ts-->
```

L’opération peut retourner une adresse invalide ou une erreur d’infrastructure. Les classes déclarent leurs identifiants avec `parentClass`.

## Syntaxe

Ces signatures synthétiques omettent les calculs internes de contrôle des clés et d’inférence. `RequireSimpleIdentifier` représente ici une contrainte synthétique imposant des identifiants littéraux simples. Ce nom ne désigne pas un type public. `Remaining` représente les variantes dont l’identifiant n’a pas de callback. Une clé étrangère ou une propriété définie à `undefined` est refusée. Dans un `pipe`, placer l’appel curifié directement dans l’étape pour inférer ses types depuis l’entrée.

### Signature curifiée

```ts
export function matchWithErrorOtherwise<
	GenericInput extends DCommon.DuploJSError,
	GenericMatcher extends Partial<Matcher<GenericInput>>,
	GenericOutput extends unknown,
>(
	matcher: GenericMatcher,
	otherwise: (
		value: Remaining<
			GenericInput,
			keyof GenericMatcher,
		>,
	) => GenericOutput,
): (
	input: GenericInput & RequireSimpleIdentifier<GenericInput>,
) => (
	| ReturnType<
		Extract<
			GenericMatcher[keyof GenericMatcher],
			DCommon.AnyFunction,
		>,
	>
	| GenericOutput
);
```

### Signature directe

```ts
export function matchWithErrorOtherwise<
	GenericInput extends DCommon.DuploJSError,
	GenericMatcher extends Partial<Matcher<GenericInput>>,
	GenericOutput extends unknown,
>(
	input: GenericInput & RequireSimpleIdentifier<GenericInput>,
	matcher: GenericMatcher,
	otherwise: (
		value: Remaining<
			GenericInput,
			keyof GenericMatcher,
		>,
	) => GenericOutput,
): (
	| ReturnType<
		Extract<
			GenericMatcher[keyof GenericMatcher],
			DCommon.AnyFunction,
		>,
	>
	| GenericOutput
);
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
- `matcher` : objet associant certains identifiants à un callback. Chaque callback reçoit la variante correspondante.
- `otherwise` : callback appelé si aucun identifiant de `matcher` ne correspond. Il reçoit uniquement les variantes restantes.

## Valeur de retour

Retourne le résultat du callback choisi. Son type est l’union des types retournés par les branches et par `otherwise`. La forme curifiée retourne une fonction attendant `input`.

## Points d’attention

Les identifiants et la couverture sont vérifiés par TypeScript. Un identifiant typé seulement comme `string` ne suffit pas. Un `Error` natif seul ne porte pas le kind requis, même si une `DuploJSError` est aussi une instance de `Error`. Un `matcher` vide transmet toutes les variantes à `otherwise`.

## Voir aussi

- [DPattern.matchWithError](/fr/v1/api/lang/pattern/matchWithError) : exiger un traitement pour chaque identifiant.
- [DEither.error](/fr/v1/api/lang/either/error) : représenter une erreur dans un résultat `Left`.
