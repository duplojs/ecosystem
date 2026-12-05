---
title: "DString.first | référence API String"
description: "DString.first lit la première unité de code d’une chaîne."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "charAt"
  link: "/fr/v1/api/lang/string/charAt"
next:
  text: "last"
  link: "/fr/v1/api/lang/string/last"
---

# first

`DString.first` lit la première unité de code d’une chaîne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/first.ts-->
```

## Syntaxe

```ts
export function first<
	GenericString extends string,
>(
	string: GenericString,
): GenericString extends unknown
	? First<GenericString>
	: never;
```

## Paramètres

- `string` : chaîne à lire.

## Valeur de retour

Retourne la première unité, ou `undefined` si la chaîne est vide.

Le type `First<GenericString>` utilise le même calcul que `At<GenericString, 0>`. Il peut déduire le résultat pour une chaîne littérale. Une contrainte de longueur minimale non nulle garantit la présence du résultat.

## Points d’attention

Les positions correspondent aux unités de code UTF-16. Un caractère Unicode hors du plan multilingue de base, comme un emoji, occupe deux unités et peut donc être séparé.

## Voir aussi

- [DString.last](/fr/v1/api/lang/string/last) : lire la dernière unité.
- [DString.at](/fr/v1/api/lang/string/at) : lire à un index donné.
- [DString.isNotEmpty](/fr/v1/api/lang/string/isNotEmpty) : vérifier que la chaîne est non vide.
