---
title: "DCommon.cast | référence API Common"
description: "DCommon.cast adapte une valeur au type attendu lorsque sa valeur littérale ou ses contraintes existantes permettent à TypeScript de démontrer la compatibilité. Il utilise notamment les implications entre contraintes que TypeScript ne déduit pas seul."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "memoPromise"
  link: "/fr/v1/api/lang/common/memoPromise"
next:
  text: "infer"
  link: "/fr/v1/api/lang/common/infer"
---

# cast

`DCommon.cast` adapte une valeur au type attendu lorsque sa valeur littérale ou ses contraintes existantes permettent à TypeScript de démontrer la compatibilité. Il utilise notamment les implications entre contraintes que TypeScript ne déduit pas seul.

La cible est fournie par le contexte, par exemple une annotation ou le paramètre d'une fonction. Le résultat porte ce type attendu, qui ne conserve pas nécessairement le littéral ou les contraintes plus précises de l'entrée.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/cast.ts-->
```

## Syntaxe

```ts
export function cast<
	const GenericInput extends unknown,
	GenericExpectedValue extends unknown,
	GenericError = CastCompatibility<GenericInput, GenericExpectedValue>,
>(
	input: GenericInput & BreakGenericLink<GenericError>,
): GenericExpectedValue;
```

Cette signature est synthétique. `GenericError` calcule la compatibilité de la valeur et de chacune des contraintes attendues. `CastCompatibility` représente ici ce calcul interne et n'est pas un type exporté. Un calcul refusé rend l'argument incompatible.

## Paramètres

- `input` : valeur dont le type doit prouver la compatibilité avec la cible.

## Valeur de retour

Retourne la même valeur, typée comme `GenericExpectedValue`. Aucune conversion ni validation n'est effectuée à l'exécution. Une donnée connue seulement comme `string` ou `number` ne prouve pas une contrainte supplémentaire. Pour une donnée externe, utilisez une validation avant de transmettre le résultat contraint.

Dans un contexte générique qui ne fournit pas une cible assez précise, `satisfies` après l'appel peut préciser le type attendu sans valider la valeur.

## Voir aussi

- [DCommon.infer](/fr/v1/api/lang/common/infer) : conserver également le littéral.
- [DCommon.createConstraintFactory](/fr/v1/api/lang/common/createConstraintFactory) : réutiliser une cible fixe.
- [DataStructure](/fr/v1/api/lang/dataStructure/) : valider une donnée à l’exécution.
