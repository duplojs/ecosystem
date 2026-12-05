---
title: "DString.indexOf | référence API String"
description: "DString.indexOf recherche la première occurrence d’une sous-chaîne."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "endsWith"
  link: "/fr/v1/api/lang/string/endsWith"
next:
  text: "lastIndexOf"
  link: "/fr/v1/api/lang/string/lastIndexOf"
---

# indexOf

`DString.indexOf` recherche la première occurrence d’une sous-chaîne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/indexOf.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function indexOf<
	GenericString extends string,
>(
	searchString: string,
): (
	string: GenericString,
) => number | undefined;
```

### Signature directe

```ts
export function indexOf<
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
- `position` : index de départ inclus pour la recherche vers la droite. Par défaut, la recherche commence à `0`. Disponible uniquement dans la forme directe.

## Valeur de retour

Retourne son index en unités de code UTF-16, ou `undefined` si elle est absente. Un résultat de `0` indique une occurrence au début.

## Points d’attention

La recherche est sensible à la casse. Testez le résultat avec `!== undefined`, car `0` est un index valide. Les règles de position et de sous-chaîne vide sont celles de la méthode JavaScript correspondante.

## Voir aussi

- [DString.lastIndexOf](/fr/v1/api/lang/string/lastIndexOf) : rechercher la dernière occurrence.
