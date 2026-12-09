---
title: "DString.includes - Référence API String"
description: "DString.includes vérifie si une chaîne contient une sous-chaîne."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "length"
  link: "/fr/v1/api/lang/string/length"
next:
  text: "startsWith"
  link: "/fr/v1/api/lang/string/startsWith"
---

# includes

`DString.includes` vérifie si une chaîne contient une sous-chaîne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/includes.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function includes<
	GenericString extends string,
	GenericSearchString extends string,
>(
	searchString: GenericSearchString,
): (
	string: GenericString,
) => string is IncludesOutput<
	GenericString,
	GenericSearchString
>;
```

### Signature directe

```ts
export function includes<
	GenericString extends string,
	GenericSearchString extends string,
>(
	string: GenericString,
	searchString: GenericSearchString,
): string is IncludesOutput<
	GenericString,
	GenericSearchString
>;
```

Les types auxiliaires `IncludesOutput` conservent le type initial et décrivent la forme reconnue. Le calcul exact dépend du type de la chaîne et de la sous-chaîne.

## Paramètres

- `string` : chaîne à examiner.
- `searchString` : sous-chaîne recherchée, avec une comparaison sensible à la casse.

## Valeur de retour

Retourne `true` si la sous-chaîne est présente. Dans la branche vraie, le type de `string` est affiné pour représenter sa présence.

## Points d’attention

La recherche est sensible à la casse. Une sous-chaîne vide correspond toujours. La forme curifiée sert notamment à composer un prédicat dans un `pipe`.

## Voir aussi

- [DString.startsWith](/fr/v1/api/lang/string/startsWith) : vérifier le préfixe d’une chaîne.
