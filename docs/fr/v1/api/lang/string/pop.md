---
title: "DString.pop - Référence API String"
description: "DString.pop retire la dernière unité de code d’une chaîne."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "shift"
  link: "/fr/v1/api/lang/string/shift"
next:
  text: "concat"
  link: "/fr/v1/api/lang/string/concat"
---

# pop

`DString.pop` retire la dernière unité de code d’une chaîne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/pop.ts-->
```

## Syntaxe

```ts
export function pop<
	GenericString extends string,
>(
	string: GenericString,
): PopOutput<GenericString>;
```

`PopOutput` est un type de retour interne. Ses garanties sont décrites ci-dessous.

## Paramètres

- `string` : chaîne dont retirer la dernière unité.

## Valeur de retour

Retourne la chaîne privée de sa dernière unité, ou une chaîne vide si l’entrée est vide. La chaîne d’origine reste inchangée.

Le type conserve une borne maximale déduite de la chaîne d’origine, notamment à partir d’un littéral, d’une longueur exacte ou d’une contrainte `MaxCharacters`. Il ne réduit pas cette borne de un et ne conserve pas les autres contraintes, y compris `AllowedCharacters`. Le résultat n’est pas inféré comme un littéral.

## Points d’attention

L’unité retirée est une unité de code UTF-16. Un caractère comme un emoji peut occuper deux unités et être coupé.

## Voir aussi

- [DString.shift](/fr/v1/api/lang/string/shift) : retirer la première unité.
- [DString.last](/fr/v1/api/lang/string/last) : lire la dernière unité sans retirer quoi que ce soit.
- [DString.slice](/fr/v1/api/lang/string/slice) : extraire une portion délimitée par des index.
