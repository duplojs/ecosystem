---
title: "DString.endsWith - Référence API String"
description: "DString.endsWith vérifie si une chaîne se termine par une sous-chaîne."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "startsWith"
  link: "/fr/v1/api/lang/string/startsWith"
next:
  text: "indexOf"
  link: "/fr/v1/api/lang/string/indexOf"
---

# endsWith

`DString.endsWith` vérifie si une chaîne se termine par une sous-chaîne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/endsWith.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function endsWith<
	GenericString extends string,
	GenericSearchString extends string,
>(
	searchString: GenericSearchString,
): (
	string: GenericString,
) => string is EndWithOutput<GenericString, GenericSearchString>;
```

### Signature directe

```ts
export function endsWith<
	GenericString extends string,
	GenericSearchString extends string,
>(
	string: GenericString,
	searchString: GenericSearchString,
): string is EndWithOutput<GenericString, GenericSearchString>;
```

Les types auxiliaires `EndWithOutput` conservent le type initial et décrivent la forme reconnue. Le calcul exact dépend du type de la chaîne et de la sous-chaîne.

## Paramètres

- `string` : chaîne à examiner.
- `searchString` : sous-chaîne recherchée, avec une comparaison sensible à la casse.

## Valeur de retour

Retourne `true` si la chaîne se termine par la sous-chaîne. Dans la branche vraie, le type de `string` est affiné avec ce suffixe.

## Points d’attention

La recherche est sensible à la casse. Une sous-chaîne vide correspond toujours. La forme curifiée sert notamment à composer un prédicat dans un `pipe`.

## Voir aussi

- [DString.startsWith](/fr/v1/api/lang/string/startsWith) : vérifier le préfixe d’une chaîne.
