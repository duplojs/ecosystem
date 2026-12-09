---
title: "DString.length - Référence API String"
description: "DString.length retourne la longueur d’une chaîne en unités de code UTF-16."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "last"
  link: "/fr/v1/api/lang/string/last"
next:
  text: "includes"
  link: "/fr/v1/api/lang/string/includes"
---

# length

`DString.length` retourne la longueur d’une chaîne en unités de code UTF-16.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/length.ts-->
```

## Syntaxe

```ts
export function length(
	string: string,
): number & DNumber.Positive;
```

## Paramètres

- `string` : chaîne dont la longueur est mesurée.

## Valeur de retour

Retourne le nombre d’unités de code UTF-16. Le résultat vaut `0` pour une chaîne vide. Son type est `number & DNumber.Positive`, une garantie de valeur supérieure ou égale à zéro. La longueur exacte d’un littéral n’est pas conservée dans le type de retour.

## Points d’attention

Une unité de code UTF-16 ne correspond pas toujours à un caractère visible. Par exemple, un emoji peut occuper deux unités.

## Voir aussi

- [DString.lengthEqual](/fr/v1/api/lang/string/lengthEqual) : vérifier une longueur exacte.
- [DString.minCharacters](/fr/v1/api/lang/string/minCharacters) : vérifier une longueur minimale.
- [DString.isNotEmpty](/fr/v1/api/lang/string/isNotEmpty) : vérifier que la chaîne est non vide.
