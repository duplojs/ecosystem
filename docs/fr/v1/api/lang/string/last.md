---
title: "DString.last | référence API String"
description: "DString.last lit la dernière unité de code d’une chaîne."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "first"
  link: "/fr/v1/api/lang/string/first"
next:
  text: "length"
  link: "/fr/v1/api/lang/string/length"
---

# last

`DString.last` lit la dernière unité de code d’une chaîne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/last.ts-->
```

## Syntaxe

```ts
export function last<
	GenericString extends string,
>(
	string: GenericString,
): GenericString extends unknown
	? Last<GenericString>
	: never;
```

## Paramètres

- `string` : chaîne à lire.

## Valeur de retour

Retourne la dernière unité, ou `undefined` si la chaîne est vide.

Le type `Last<GenericString>` utilise le même calcul que `At<GenericString, -1>`. Il peut déduire le résultat pour une chaîne littérale. Une contrainte de longueur minimale non nulle garantit la présence du résultat.

## Points d’attention

Les positions correspondent aux unités de code UTF-16. Un caractère Unicode hors du plan multilingue de base, comme un emoji, occupe deux unités et peut donc être séparé.

## Voir aussi

- [DString.first](/fr/v1/api/lang/string/first) : lire la première unité.
- [DString.at](/fr/v1/api/lang/string/at) : lire à un index donné.
- [DString.isNotEmpty](/fr/v1/api/lang/string/isNotEmpty) : vérifier que la chaîne est non vide.
