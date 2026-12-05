---
title: "DString.to | référence API String"
description: "Documentation de DString.to pour les chaînes de caractères."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "uncapitalize"
  link: "/fr/v1/api/lang/string/uncapitalize"
next:
  text: "stringify"
  link: "/fr/v1/api/lang/string/stringify"
---

# to

`DString.to` convertit une valeur en texte par interpolation JavaScript. Elle convient notamment pour construire un identifiant textuel à partir d'une valeur primitive tout en conservant son type littéral lorsqu'il est connu.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/to.ts-->
```

## Syntaxe

```ts
export function to<
	GenericValue extends Stringifyable,
>(
	value: GenericValue,
): ComputeResult<GenericValue>;
```

`Stringifyable` accepte `null`, `undefined` ou une valeur possédant une méthode `toString(): string`. `ComputeResult` désigne le type calculé à partir de l'entrée.

## Paramètres

- `value` : valeur à convertir par interpolation.

## Valeur de retour

Retourne la chaîne produite par l'interpolation. Les littéraux de chaînes, nombres, booléens, bigints, `null` et `undefined` donnent leurs représentations littérales dans le type. Pour un `number` non littéral, le type est `string & DString.Number`, une chaîne portant la contrainte numérique du domaine. Pour un objet, le type annoncé reprend le type de retour de sa méthode `toString`.

## Points d’attention

La conversion suit la coercition JavaScript des chaînes. Un objet ordinaire donne généralement `[object Object]`, pas une représentation de ses propriétés. Une conversion personnalisée peut échouer ou lever une exception. La signature ne garantit pas que la coercition runtime utilise effectivement `toString` lorsqu'une autre méthode de conversion est définie.

## Voir aussi

- [DString.stringify](/fr/v1/api/lang/string/stringify) : obtenir en priorité une représentation JSON d'une valeur quelconque.
- [DString.isNumber](/fr/v1/api/lang/string/isNumber) : vérifier qu'une chaîne représente un nombre.
