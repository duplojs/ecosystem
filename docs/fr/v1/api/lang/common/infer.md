---
title: "DCommon.infer | référence API Common"
description: "DCommon.infer déduit des contraintes compatibles avec une valeur littérale et le type attendu, tout en conservant le type littéral dans le résultat. Il est utile notamment pour une propriété transmise à une fonction générique, lorsque sa valeur exacte doit rester visible dans le type obtenu."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "cast"
  link: "/fr/v1/api/lang/common/cast"
next:
  text: "createConstraintFactory"
  link: "/fr/v1/api/lang/common/createConstraintFactory"
---

# infer

`DCommon.infer` déduit des contraintes compatibles avec une valeur littérale et le type attendu, tout en conservant le type littéral dans le résultat. Il est utile notamment pour une propriété transmise à une fonction générique, lorsque sa valeur exacte doit rester visible dans le type obtenu.

TypeScript doit connaître un littéral de chaîne ou de nombre, ou un tuple. Une valeur élargie à `string`, `number` ou à un tableau ordinaire ne fournit pas cette information.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/infer.ts-->
```

## Syntaxe

```ts
export function infer<
	GenericOutput extends unknown,
	const GenericInput extends ComputeInput<GenericOutput> = never,
	GenericComputedOutput = ComputeInferConstraint<
		GenericInput,
		Extract<GenericOutput, SupportedOutputInfer>
	>,
>(
	input: GenericInput & ComputeInferInputRequirement<GenericInput> & InferenceCheck<GenericComputedOutput>,
): InferenceResult<GenericInput, GenericOutput, GenericComputedOutput>;
```

Cette signature est synthétique. Le calcul vérifie les contraintes déductibles pour la cible et refuse les entrées incompatibles. `InferenceCheck` et `InferenceResult` représentent ici les calculs internes et ne sont pas des types exportés. Le retour exact dépend du contexte d'inférence.

## Paramètres

- `input` : littéral ou tuple compatible avec le type attendu.

## Valeur de retour

Retourne la même valeur. Dans un contexte permettant le calcul, son type conserve le littéral et porte les contraintes déduites pour la cible. La fonction ne vérifie ni ne transforme la valeur à l'exécution. À la différence de `cast`, elle est destinée aux entrées littérales et conserve leur précision.

## Voir aussi

- [DCommon.cast](/fr/v1/api/lang/common/cast) : utiliser une preuve existante avec une cible attendue.
- [DCommon.createConstraintFactory](/fr/v1/api/lang/common/createConstraintFactory) : fixer une cible réutilisable.
