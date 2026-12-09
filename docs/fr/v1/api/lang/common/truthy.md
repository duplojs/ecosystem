---
title: "DCommon.truthy | référence API Common"
description: "DCommon.truthy : teste si une valeur est considérée comme vraie par JavaScript."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "instanceOf"
  link: "/fr/v1/api/lang/common/instanceOf"
next:
  text: "falsy"
  link: "/fr/v1/api/lang/common/falsy"
---

# truthy

`DCommon.truthy` teste si une valeur est considérée comme vraie par JavaScript.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/truthy.ts-->
```

## Syntaxe

```ts
export function truthy<
	GenericInput extends unknown,
>(input: GenericInput): input is Exclude<GenericInput, FalsyValue>;
```

## Paramètres

- `input` : valeur à tester.

## Valeur de retour

Retourne `true` si la valeur est truthy. Dans la branche positive, TypeScript exclut de l’union les membres falsy représentables.

## Points d’attention

Les valeurs falsy sont `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined` et `NaN`. Les types généraux comme `string` ou `number` restent inchangés par `Exclude`, et TypeScript ne possède pas de type littéral pour `NaN`. Une chaîne typée `string` peut donc encore être vide selon son type, même après le test.

## Voir aussi

- [DCommon.falsy](/fr/v1/api/lang/common/falsy) : tester les valeurs considérées comme fausses.
