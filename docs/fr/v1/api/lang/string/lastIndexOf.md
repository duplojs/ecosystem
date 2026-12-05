---
title: "DString.lastIndexOf | référence API String"
description: "DString.lastIndexOf recherche la dernière occurrence d’une sous-chaîne."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "indexOf"
  link: "/fr/v1/api/lang/string/indexOf"
next:
  text: "search"
  link: "/fr/v1/api/lang/string/search"
---

# lastIndexOf

`DString.lastIndexOf` recherche la dernière occurrence d’une sous-chaîne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/lastIndexOf.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function lastIndexOf<
	GenericString extends string,
>(
	searchString: string,
): (
	string: GenericString,
) => number | undefined;
```

### Signature directe

```ts
export function lastIndexOf<
	GenericString extends string,
>(
	string: GenericString,
	searchString: string,
	position?: number,
): number | undefined;
```

## Paramètres

- `string` : chaîne à examiner.
- `searchString` : sous-chaîne recherchée, avec une comparaison sensible à la casse.
- `position` : index de départ inclus pour la recherche vers la gauche. Par défaut, la recherche commence à la fin de la chaîne. Disponible uniquement dans la forme directe.

## Valeur de retour

Retourne son index en unités de code UTF-16, ou `undefined` si elle est absente. Un résultat de `0` indique une occurrence au début.

## Points d’attention

La recherche est sensible à la casse. Testez le résultat avec `!== undefined`, car `0` est un index valide. Les règles de position et de sous-chaîne vide sont celles de la méthode JavaScript correspondante.

## Voir aussi

- [DString.indexOf](/fr/v1/api/lang/string/indexOf) : rechercher la première occurrence.
