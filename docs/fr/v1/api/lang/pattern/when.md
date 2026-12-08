---
title: "DPattern.when | sélectionner les valeurs acceptées par un prédicat"
description: "Sélectionner les valeurs acceptées par un prédicat avec DPattern.when."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "match"
  link: "/fr/v1/api/lang/pattern/match"
next:
  text: "whenNot"
  link: "/fr/v1/api/lang/pattern/whenNot"
---

# when

`DPattern.when` sélectionne les valeurs acceptées par un prédicat et leur applique une fonction. Les valeurs restantes sont disponibles pour les étapes suivantes. Cette fonction est utile lorsqu'une vérification existante décrit le cas à traiter sans nécessiter un nouveau motif.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/when/index.ts-->
```

<details>
<summary>Voir when/response.ts</summary>

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/when/response.ts-->
```

</details>
Le prédicat créé par `isMatch` reconnaît les réponses contenant `data.id`. La fonction reçoit la variante `data`. La réponse `error` reste disponible dans `otherwise`, qui utilise son message. Une réponse déjà traitée passe directement au résultat final.

## Syntaxe

Ces signatures synthétiques omettent les contraintes internes utilisées pour guider l'inférence. `GenericInput` représente les valeurs non traitées et `GenericInputPatternResult` les résultats des branches précédentes. Pour un prédicat de type, `GenericPredicatedInput` représente les valeurs acceptées par ce prédicat.

### Signature curifiée avec prédicat de type

```ts
export function when<
	GenericInput extends unknown,
	GenericInputPatternResult extends PatternResult,
	GenericPredicatedInput extends GenericInput,
	GenericOutput extends unknown,
>(
	predicate: (
		value: GenericInput,
	) => value is GenericPredicatedInput,
	theFunction: (
		value: GenericPredicatedInput,
	) => GenericOutput,
): (
	input: GenericInput | GenericInputPatternResult,
) => (
	| GenericInputPatternResult
	| Exclude<GenericInput, GenericPredicatedInput>
	| PatternResult<GenericOutput>
);
```

### Signature curifiée avec prédicat booléen

```ts
export function when<
	GenericInput extends unknown,
	GenericInputPatternResult extends PatternResult,
	GenericOutput extends unknown,
>(
	predicate: (
		value: GenericInput,
	) => boolean,
	theFunction: (
		value: GenericInput,
	) => GenericOutput,
): (
	input: GenericInput | GenericInputPatternResult,
) => (
	| GenericInputPatternResult
	| GenericInput
	| PatternResult<GenericOutput>
);
```

### Signature directe avec prédicat de type

```ts
export function when<
	GenericInput extends unknown,
	GenericInputPatternResult extends PatternResult,
	GenericPredicatedInput extends GenericInput,
	GenericOutput extends unknown,
>(
	input: GenericInput | GenericInputPatternResult,
	predicate: (
		value: GenericInput,
	) => value is GenericPredicatedInput,
	theFunction: (
		value: GenericPredicatedInput,
	) => GenericOutput,
): (
	| GenericInputPatternResult
	| Exclude<GenericInput, GenericPredicatedInput>
	| PatternResult<GenericOutput>
);
```

### Signature directe avec prédicat booléen

```ts
export function when<
	GenericInput extends unknown,
	GenericInputPatternResult extends PatternResult,
	GenericOutput extends unknown,
>(
	input: GenericInput | GenericInputPatternResult,
	predicate: (
		value: GenericInput,
	) => boolean,
	theFunction: (
		value: GenericInput,
	) => GenericOutput,
): (
	| GenericInputPatternResult
	| GenericInput
	| PatternResult<GenericOutput>
);
```

## Paramètres

- `input` : valeur à examiner, éventuellement issue d'une étape précédente. La forme curifiée reçoit cette valeur dans le `pipe`.
- `predicate` : fonction qui reçoit la valeur non traitée et retourne un booléen. La branche est sélectionnée si ce résultat est `true`. Un prédicat de type indique en outre à TypeScript le type des valeurs qu'il accepte.
- `theFunction` : fonction appliquée à la valeur sélectionnée. Son paramètre dépend du prédicat et des cas encore disponibles.

## Valeur de retour

Retourne un `PatternResult` contenant le résultat de `theFunction` lorsque la condition sélectionne la valeur. Sinon, retourne la valeur inchangée. Un `PatternResult` déjà présent est transmis sans appeler le prédicat ni la fonction.

Avec un prédicat de type, la fonction reçoit le type reconnu et celui-ci est exclu des valeurs restantes lorsque TypeScript peut l'exprimer. Avec un prédicat booléen, le type de l'entrée reste disponible aussi bien dans la branche que dans la suite, même si le test sélectionne effectivement une partie des valeurs au runtime.

Terminer avec `otherwise` pour traiter les valeurs restantes et extraire un résultat déjà enveloppé. Lorsque toutes les possibilités sont couvertes dans les types, `exhaustive` peut extraire le résultat sans repli.

## Exemples complémentaires

### Utiliser une condition booléenne

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/when/boolean.ts-->
```
Le seuil est connu seulement à l'exécution. Une mesure supérieure produit une alerte, les autres produisent un message normal. Les deux callbacks reçoivent toujours `Reading` dans les types, car le booléen ne prouve aucun sous-type.

## Voir aussi

- [DPattern.match](/fr/v1/api/lang/pattern/match) : enchaîner des branches par motif ou prédicat.
- [DPattern.whenNot](/fr/v1/api/lang/pattern/whenNot) : sélectionner les valeurs refusées par un prédicat.
- [DPattern.otherwise](/fr/v1/api/lang/pattern/otherwise) : terminer avec un traitement de repli.
