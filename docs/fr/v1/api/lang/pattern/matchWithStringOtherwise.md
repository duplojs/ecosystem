---
title: "DPattern.matchWithStringOtherwise | traiter certains littéraux"
description: "DPattern.matchWithStringOtherwise permet de traiter certains littéraux parmi des chaînes littérales."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "matchWithString"
  link: "/fr/v1/api/lang/pattern/matchWithString"
next:
  text: "matchWithNumber"
  link: "/fr/v1/api/lang/pattern/matchWithNumber"
---

# matchWithStringOtherwise

`DPattern.matchWithStringOtherwise` choisit directement un callback selon la valeur d’une union de chaînes littérales. Le callback `otherwise` reçoit les littéraux non présents dans `matcher`. Il accepte aussi les nouvelles valeurs ajoutées à l’union sans imposer de nouvelle branche.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/matchWithStringOtherwise.ts-->
```

Le statut `sent` utilise son traitement dédié. Les statuts `queued`, `cancelled` et `failed` utilisent le traitement commun et restent distinguables dans son paramètre.

## Syntaxe

Ces signatures synthétiques conservent les relations entre les génériques et les callbacks. Elles omettent les mécanismes internes d’inférence et de vérification des clés. Les clés étrangères à l’union et les propriétés de valeur `undefined` restent refusées. Pour la forme curifiée, placer l’appel directement dans `pipe` permet d’inférer les types à partir de la valeur transmise.

### Signature curifiée

```ts
export function matchWithStringOtherwise<
	GenericInput extends string,
	GenericClearInput extends Extract<
		DCommon.RemoveConstraint<GenericInput>,
		string,
	>,
	GenericMatcher extends Partial<Matcher<GenericClearInput>>,
	GenericOutput extends unknown,
>(
	matcher: GenericMatcher & Partial<Matcher<GenericClearInput>>,
	otherwise: (
		value: Exclude<
			GenericInput,
			keyof GenericMatcher,
		>,
	) => GenericOutput,
): (
	input: GenericInput & DString.RequireSimpleLiteral<GenericClearInput>,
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
export function matchWithStringOtherwise<
	GenericInput extends string,
	GenericClearInput extends Extract<
		DCommon.RemoveConstraint<GenericInput>,
		string,
	>,
	GenericMatcher extends Partial<Matcher<GenericClearInput>>,
	GenericOutput extends unknown,
>(
	input: GenericInput & DString.RequireSimpleLiteral<GenericClearInput>,
	matcher: GenericMatcher & Partial<Matcher<GenericClearInput>>,
	otherwise: (
		value: Exclude<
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
	GenericInput extends string,
> = {
	[LiteralValue in GenericInput]: (value: LiteralValue) => unknown;
};
```

## Paramètres

- `input` : valeur de type littéral ou union de littéraux de type `string`. Dans la forme curifiée, elle est transmise à la fonction retournée.
- `matcher` : un objet associant certains littéraux à leurs callbacks. Une propriété présente doit contenir une fonction. Chaque callback reçoit le littéral correspondant à sa clé. Les clés étrangères à l’union sont refusées.
- `otherwise` : callback appelé avec la valeur lorsque `matcher` ne possède pas de branche correspondante. Son paramètre conserve l’union des valeurs non couvertes.

## Valeur de retour

Retourne directement le résultat du callback sélectionné. Son type est l’union des types de retour des branches et de celui de `otherwise`. Cette fonction ne produit pas de `PatternResult` et ne nécessite pas de finalisation avec `exhaustive` ou `otherwise`.

## Points d’attention

Une valeur de type `string` général ne suffit pas. L’entrée doit conserver ses types littéraux. Les garanties de couverture et de clés sont vérifiées à la compilation.

## Voir aussi

- [DPattern.matchWithString](/fr/v1/api/lang/pattern/matchWithString) : exiger un traitement pour chaque valeur.
- [DPattern.match](/fr/v1/api/lang/pattern/match) : discriminer avec des motifs plus généraux et enchaîner des branches.
