---
title: "DPattern.matchWithString | traiter chaque littéral"
description: "DPattern.matchWithString permet de traiter chaque littéral parmi des chaînes littérales."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "otherwise"
  link: "/fr/v1/api/lang/pattern/otherwise"
next:
  text: "matchWithStringOtherwise"
  link: "/fr/v1/api/lang/pattern/matchWithStringOtherwise"
---

# matchWithString

`DPattern.matchWithString` choisit directement un callback selon la valeur d’une union de chaînes littérales. Chaque valeur de l’union doit avoir sa propre branche. Une valeur ajoutée à l’union impose donc de compléter `matcher`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/matchWithString.ts-->
```

Le statut `queued` sélectionne sa branche et son callback reçoit exactement `"queued"`. Les deux autres statuts ont chacun leur branche.

## Syntaxe

Ces signatures synthétiques conservent les relations entre les génériques et les callbacks. Elles omettent les mécanismes internes d’inférence et de vérification des clés. Les clés étrangères à l’union restent refusées. Pour la forme curifiée, placer l’appel directement dans `pipe` permet d’inférer les types à partir de la valeur transmise.

### Signature curifiée

```ts
export function matchWithString<
	GenericInput extends string,
	GenericClearInput extends Extract<
		DCommon.RemoveConstraint<GenericInput>,
		string,
	>,
	GenericMatcher extends Matcher<GenericClearInput>,
>(
	matcher: GenericMatcher & Matcher<GenericClearInput>,
): (
	input: GenericInput & DString.RequireSimpleLiteral<GenericClearInput>,
) => ReturnType<
	GenericMatcher[keyof GenericMatcher],
>;
```

### Signature directe

```ts
export function matchWithString<
	GenericInput extends string,
	GenericClearInput extends Extract<
		DCommon.RemoveConstraint<GenericInput>,
		string,
	>,
	GenericMatcher extends Matcher<GenericClearInput>,
>(
	input: GenericInput & DString.RequireSimpleLiteral<GenericClearInput>,
	matcher: GenericMatcher & Matcher<GenericClearInput>,
): ReturnType<
	GenericMatcher[keyof GenericMatcher],
>;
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
- `matcher` : un objet associant chaque littéral possible à son callback. Chaque callback reçoit le littéral correspondant à sa clé. Les clés étrangères à l’union sont refusées.

## Valeur de retour

Retourne directement le résultat du callback sélectionné. Son type est l’union des types de retour des branches. Cette fonction ne produit pas de `PatternResult` et ne nécessite pas de finalisation avec `exhaustive` ou `otherwise`.

## Points d’attention

Une valeur de type `string` général ne suffit pas. L’entrée doit conserver ses types littéraux. Les garanties de couverture et de clés sont vérifiées à la compilation.

## Voir aussi

- [DPattern.matchWithStringOtherwise](/fr/v1/api/lang/pattern/matchWithStringOtherwise) : prévoir un traitement commun aux valeurs restantes.
- [DPattern.match](/fr/v1/api/lang/pattern/match) : discriminer avec des motifs plus généraux et enchaîner des branches.
