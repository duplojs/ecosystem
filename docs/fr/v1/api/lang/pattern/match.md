---
title: "DPattern.match | sélectionner par motif"
description: "Sélectionner par motif avec DPattern.match."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Pattern"
  link: "/fr/v1/api/lang/pattern/"
next:
  text: "when"
  link: "/fr/v1/api/lang/pattern/when"
---

# match

`DPattern.match` associe un motif à un traitement. Il sélectionne les valeurs qui correspondent au motif et laisse les autres disponibles pour les branches suivantes. Avec un seul argument, il crée un builder qui rassemble plusieurs branches et termine le traitement en une opération.

Cette approche est utile pour adapter une union de structures externes qui ne partagent pas de discriminant. Le motif peut décrire seulement les propriétés nécessaires, y compris à plusieurs niveaux.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/match/index.ts-->
```

<details>
<summary>Voir match/product.ts</summary>

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/match/product.ts-->
```

</details>

La première branche cherche une propriété `merchant.name` de type chaîne. Elle reçoit le produit avec `merchant`. La deuxième cherche une condition de produit d'occasion parmi les deux valeurs possibles. Le repli reçoit uniquement la forme `unavailable`, qui n'a été sélectionnée par aucune des branches précédentes. Les propriétés non mentionnées dans le motif restent accessibles dans la branche.

## Syntaxe

Ces signatures synthétiques omettent les contraintes internes utilisées pour guider l'inférence. `GenericInput` représente les valeurs non traitées et `GenericInputPatternResult` les résultats des branches précédentes. Les types `ComplexMatchedValue` et `ComplexUnMatchedValue` calculent respectivement les valeurs sélectionnées et restantes à partir de l'entrée et de la valeur décrite par le motif. Le retour effectif exclut aussi `PatternResult<GenericOutput>` lorsqu'aucune valeur ne peut correspondre au motif.

### Signature curifiée

```ts
export function match<
	GenericInput extends unknown,
	GenericInputPatternResult extends PatternResult,
	const GenericPattern extends Pattern<GenericInput>,
	GenericOutput extends unknown,
>(
	pattern: GenericPattern,
	theFunction: (
		value: ComplexMatchedValue<
			GenericInput,
			PatternValue<GenericPattern>,
		>,
	) => GenericOutput,
): (
	input: GenericInput | GenericInputPatternResult,
) => (
	| GenericInputPatternResult
	| ComplexUnMatchedValue<
		GenericInput,
		PatternValue<GenericPattern>,
	>
	| PatternResult<GenericOutput>
);
```

### Signature directe

```ts
export function match<
	GenericInput extends unknown,
	GenericInputPatternResult extends PatternResult,
	const GenericPattern extends Pattern<GenericInput>,
	GenericOutput extends unknown,
>(
	input: GenericInput | GenericInputPatternResult,
	pattern: GenericPattern,
	theFunction: (
		value: ComplexMatchedValue<
			GenericInput,
			PatternValue<GenericPattern>,
		>,
	) => GenericOutput,
): (
	| GenericInputPatternResult
	| ComplexUnMatchedValue<
		GenericInput,
		PatternValue<GenericPattern>,
	>
	| PatternResult<GenericOutput>
);

export function match<
	GenericInput extends unknown,
>(
	input: GenericInput,
): MatchBuilder<GenericInput>;
```

La forme builder ci-dessus représente le cas d'une entrée connue. Pour une entrée de type `unknown`, le builder emploie le type général `DCommon.AnyValue`.

## Paramètres

- `input` : valeur ou union de valeurs à examiner. La forme à un seul argument crée un builder.
- `pattern` : motif à comparer à la valeur, notamment un littéral, un objet partiel, un tableau, un prédicat ou une combinaison créée par `union`.
- `theFunction` : fonction appelée avec la valeur sélectionnée. Son paramètre est affiné selon le motif et les cas déjà traités.

## Valeur de retour

Avec un motif et une fonction, retourne le résultat de la branche enveloppé dans un `PatternResult` si le motif correspond. Sinon, retourne la valeur d'entrée. Un `PatternResult` issu d'une étape précédente est transmis sans être testé à nouveau.

Avec le seul `input`, retourne un builder. Chaque branche ajoute son type de retour à l'union des résultats et réduit, lorsque le motif le permet, le type des cas restant à traiter. Les branches sont évaluées dans l'ordre à la finalisation et seule la première qui correspond exécute sa fonction.

## Construire et terminer un traitement

- `.with(pattern, theFunction)` ajoute une branche fondée sur un motif.
- `.when(predicate, theFunction)` ajoute une branche pour les valeurs acceptées par le prédicat.
- `.whenNot(predicate, theFunction)` ajoute une branche pour les valeurs refusées par le prédicat.
- `.otherwise(theFunction)` termine le traitement. Si aucune branche ne correspond, sa fonction reçoit la valeur restante.
- `.exhaustive()` termine le traitement sans repli. TypeScript ne permet son appel que si aucun cas ne reste à traiter. Si les types ne reflètent pas la valeur réelle et qu'aucune branche ne correspond, une erreur est levée à l'exécution.

Les prédicats de type permettent de réduire les cas restants. Un prédicat retournant seulement `boolean` effectue un test à l'exécution, mais ne permet pas à lui seul d'éliminer un type de l'union restante.

Dans un `pipe`, chaque appel fonctionnel traite une branche immédiatement. `otherwise` applique un repli ou extrait le résultat déjà enveloppé. `exhaustive` extrait ce résultat lorsque le type ne contient plus de valeur non traitée.

## Exemples complémentaires

### Traiter les préfixes de tuples dans un pipe

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/match/exhaustive.ts-->
```

Chaque motif de tableau décrit ici un préfixe. Le premier sélectionne le tuple commençant par `"text"`, sans imposer que le tableau s'arrête à cet élément. Le second traite le préfixe `"count"`. Les deux cas étant couverts, `exhaustive` extrait la chaîne ou le nombre produit.

### Combiner motifs et prédicats dans le builder

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/match/builder-predicates.ts-->
```

`whenNot` sélectionne `blocked`, car le prédicat accepte les deux autres états. `when` traite ensuite `ready` et `with` couvre le dernier cas, `queued`. La finalisation infère l'union des trois résultats littéraux.

## Voir aussi

- [DPattern.isMatch](/fr/v1/api/lang/pattern/isMatch) : construire un prédicat à partir d'un motif.
- [DPattern.union](/fr/v1/api/lang/pattern/union) : regrouper plusieurs motifs dans une branche.
- [DPattern.otherwise](/fr/v1/api/lang/pattern/otherwise) : terminer un traitement composé avec un repli.
