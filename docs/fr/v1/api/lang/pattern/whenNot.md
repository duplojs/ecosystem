---
title: "DPattern.whenNot | sélectionner les valeurs refusées par un prédicat"
description: "Sélectionner les valeurs refusées par un prédicat avec DPattern.whenNot."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "when"
  link: "/fr/v1/api/lang/pattern/when"
next:
  text: "isMatch"
  link: "/fr/v1/api/lang/pattern/isMatch"
---

# whenNot

`DPattern.whenNot` sélectionne les valeurs refusées par un prédicat et leur applique une fonction. Les valeurs restantes sont disponibles pour les étapes suivantes. Cette fonction est utile lorsqu'une vérification existante décrit le cas à traiter sans nécessiter un nouveau motif.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/whenNot/index.ts-->
```

<details>
<summary>Voir whenNot/response.ts</summary>

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/whenNot/response.ts-->
```

</details>
Le prédicat reconnaît les réponses contenant `data.id`. `whenNot` inverse cette condition et appelle donc sa fonction pour la variante `error`. La réponse acceptée par le prédicat reste disponible dans `otherwise`, où son contenu `data` est accessible.

## Syntaxe

Ces signatures synthétiques omettent les contraintes internes utilisées pour guider l'inférence. `GenericInput` représente les valeurs non traitées et `GenericInputPatternResult` les résultats des branches précédentes. Pour un prédicat de type, `GenericPredicatedInput` représente les valeurs acceptées par ce prédicat.

### Signature curifiée avec prédicat de type

```ts
export function whenNot<
	GenericInput extends unknown,
	GenericInputPatternResult extends PatternResult,
	GenericPredicatedInput extends GenericInput,
	GenericOutput extends unknown,
>(
	predicate: (
		value: GenericInput,
	) => value is GenericPredicatedInput,
	theFunction: (
		value: Exclude<GenericInput, GenericPredicatedInput>,
	) => GenericOutput,
): (
	input: GenericInput | GenericInputPatternResult,
) => (
	| GenericInputPatternResult
	| GenericPredicatedInput
	| PatternResult<GenericOutput>
);
```

### Signature curifiée avec prédicat booléen

```ts
export function whenNot<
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
export function whenNot<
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
		value: Exclude<GenericInput, GenericPredicatedInput>,
	) => GenericOutput,
): (
	| GenericInputPatternResult
	| GenericPredicatedInput
	| PatternResult<GenericOutput>
);
```

### Signature directe avec prédicat booléen

```ts
export function whenNot<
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
- `predicate` : fonction qui reçoit la valeur non traitée et retourne un booléen. La branche est sélectionnée si ce résultat est `false`. Un prédicat de type indique en outre à TypeScript le type des valeurs qu'il accepte.
- `theFunction` : fonction appliquée à la valeur sélectionnée. Son paramètre dépend du prédicat et des cas encore disponibles.

## Valeur de retour

Retourne un `PatternResult` contenant le résultat de `theFunction` lorsque la condition sélectionne la valeur. Sinon, retourne la valeur inchangée. Un `PatternResult` déjà présent est transmis sans appeler le prédicat ni la fonction.

Avec un prédicat de type, la fonction reçoit le complément du type reconnu et les valeurs acceptées restent disponibles. Ce complément suit les règles d'`Exclude` de TypeScript et peut être moins précis si les types de l'union se chevauchent. Avec un prédicat booléen, le type de l'entrée reste disponible dans les deux branches, car le compilateur ne peut pas déduire le complément du test.

Terminer avec `otherwise` pour traiter les valeurs restantes et extraire un résultat déjà enveloppé. Lorsque toutes les possibilités sont couvertes dans les types, `exhaustive` peut extraire le résultat sans repli.

## Exemples complémentaires

### Utiliser une condition booléenne

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/whenNot/boolean.ts-->
```
La branche s'applique lorsque le total est inférieur au seuil et ajoute les frais. Les commandes acceptées par le prédicat conservent leur total. Le test ne distingue pas deux types TypeScript, donc les deux callbacks reçoivent `Shipment`.

### Poursuivre après un appel direct

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/whenNot/direct.ts-->
```

Le prédicat accepte `ready` et `queued`. La branche inverse transforme `blocked`, dont le résultat est enveloppé. Le `when` suivant traite `ready` sans réexaminer ce résultat, puis le repli reçoit uniquement `queued`.

## Voir aussi

- [DPattern.match](/fr/v1/api/lang/pattern/match) : enchaîner des branches par motif ou prédicat.
- [DPattern.when](/fr/v1/api/lang/pattern/when) : sélectionner les valeurs acceptées par un prédicat.
- [DPattern.otherwise](/fr/v1/api/lang/pattern/otherwise) : terminer avec un traitement de repli.
