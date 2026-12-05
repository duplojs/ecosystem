---
title: "DString.startsWith | référence API String"
description: "DString.startsWith vérifie si une chaîne commence par une sous-chaîne."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "includes"
  link: "/fr/v1/api/lang/string/includes"
next:
  text: "endsWith"
  link: "/fr/v1/api/lang/string/endsWith"
---

# startsWith

`DString.startsWith` vérifie si une chaîne commence par une sous-chaîne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/startsWith.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function startsWith<
	GenericString extends string,
	GenericSearchString extends string,
>(
	searchString: GenericSearchString,
): (
	string: GenericString,
) => string is StartWithOutput<GenericString, GenericSearchString>;
```

### Signature directe

```ts
export function startsWith<
	GenericString extends string,
	GenericSearchString extends string,
>(
	string: GenericString,
	searchString: GenericSearchString,
): string is StartWithOutput<GenericString, GenericSearchString>;
```

Les types auxiliaires `StartWithOutput` conservent le type initial et décrivent la forme reconnue. Le calcul exact dépend du type de la chaîne et de la sous-chaîne.

## Paramètres

- `string` : chaîne à examiner.
- `searchString` : sous-chaîne recherchée, avec une comparaison sensible à la casse.

## Valeur de retour

Retourne `true` si la chaîne commence par la sous-chaîne. Dans la branche vraie, le type de `string` est affiné avec ce préfixe.

## Points d’attention

La recherche est sensible à la casse. Une sous-chaîne vide correspond toujours. La forme curifiée sert notamment à composer un prédicat dans un `pipe`.

## Voir aussi

- [DString.endsWith](/fr/v1/api/lang/string/endsWith) : vérifier le suffixe d’une chaîne.
