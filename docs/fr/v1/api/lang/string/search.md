---
title: "DString.search | référence API String"
description: "DString.search recherche la première correspondance d’un motif."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "lastIndexOf"
  link: "/fr/v1/api/lang/string/lastIndexOf"
next:
  text: "test"
  link: "/fr/v1/api/lang/string/test"
---

# search

`DString.search` recherche la première correspondance d’un motif.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/search.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function search<
	GenericString extends string,
>(
	pattern: string | RegExp,
): (
	string: GenericString,
) => number | undefined;
```

### Signature directe

```ts
export function search<
	GenericString extends string,
>(
	string: GenericString,
	pattern: string | RegExp,
): number | undefined;
```

## Paramètres

- `string` : chaîne à examiner.
- `pattern` : expression régulière ou chaîne interprétée comme une expression régulière.

## Valeur de retour

Retourne l’index de la première correspondance en unités de code UTF-16, ou `undefined` si elle est absente. Un résultat de `0` indique une correspondance au début.

## Points d’attention

Une chaîne passée comme motif est convertie en expression régulière. Ses caractères spéciaux gardent donc leur signification. Vérifiez le résultat avec `!== undefined`, car `0` est une position valide.

## Voir aussi

- [DString.extract](/fr/v1/api/lang/string/extract) : extraire la correspondance et ses captures.
