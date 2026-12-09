---
title: "DCommon.falsy | référence API Common"
description: "DCommon.falsy : teste si une valeur est considérée comme fausse par JavaScript."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "truthy"
  link: "/fr/v1/api/lang/common/truthy"
next:
  text: "and"
  link: "/fr/v1/api/lang/common/and"
---

# falsy

`DCommon.falsy` teste si une valeur est considérée comme fausse par JavaScript.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/falsy.ts-->
```

## Syntaxe

```ts
export function falsy<
	GenericInput extends unknown,
>(input: GenericInput): input is ForcePredicate<GenericInput, Falsy<GenericInput>>;
```

## Paramètres

- `input` : valeur à tester.

## Valeur de retour

Retourne `true` si la valeur est falsy. Dans la branche positive, le type conserve les membres falsy représentables et ajoute notamment les littéraux `""`, `0` et `0n` pour les types généraux correspondants.

## Points d’attention

Le test reconnaît `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined` et `NaN`. TypeScript ne possède pas de type littéral pour `NaN`, qui ne peut donc pas être distingué statiquement. Par exemple, pour une entrée `number`, le type indiqué dans la branche positive est `0` alors que `NaN` satisfait aussi le test à l’exécution. `Falsy` et `ForcePredicate` sont des types auxiliaires internes qui calculent le type compatible avec l’entrée.

## Voir aussi

- [DCommon.truthy](/fr/v1/api/lang/common/truthy) : tester les valeurs considérées comme vraies.
