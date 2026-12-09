---
title: "DString.test - Référence API String"
description: "DString.test vérifie si une expression régulière correspond à une partie d’une chaîne."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "search"
  link: "/fr/v1/api/lang/string/search"
next:
  text: "extract"
  link: "/fr/v1/api/lang/string/extract"
---

# test

`DString.test` vérifie si une expression régulière correspond à une partie d’une chaîne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/test.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function test<
	GenericString extends string,
>(
	regExp: RegExp,
): (
	string: GenericString,
) => boolean;
```

### Signature directe

```ts
export function test<
	GenericString extends string,
>(
	string: GenericString,
	regExp: RegExp,
): boolean;
```

## Paramètres

- `string` : chaîne à examiner.
- `regExp` : expression régulière à tester.

## Valeur de retour

Retourne `true` si l’expression trouve une correspondance, sinon `false`. Cette fonction ne produit pas de prédicat de type.

## Points d’attention

Avec les drapeaux `g` ou `y`, `RegExp.test` utilise et modifie `lastIndex`. Réutiliser la même expression peut donc changer le résultat des appels successifs. Utilisez `^` et `$` pour exiger une correspondance sur toute la chaîne.

## Voir aussi

- [DString.search](/fr/v1/api/lang/string/search) : obtenir la position d’une correspondance.
