---
title: "DString.sortCompare | référence API String"
description: "Documentation de DString.sortCompare pour les chaînes de caractères."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "sort"
  link: "/fr/v1/api/lang/string/sort"
next:
  text: "String"
  link: "/fr/v1/api/lang/string/"
---

# sortCompare

`DString.sortCompare` compare deux chaînes avec un collateur anglais configuré pour le tri numérique. Elle peut servir de comparateur à un tri lorsque les nombres présents dans le texte doivent être classés selon leur valeur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/sortCompare.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function sortCompare(
	valueB: string,
): (
	valueA: string,
) => number;
```

### Signature directe

```ts
export function sortCompare(
	valueA: string,
	valueB: string,
): number;
```

## Paramètres

- `valueA` : première chaîne comparée.
- `valueB` : seconde chaîne comparée. Dans la forme curifiée, elle est fournie avant `valueA`.

## Valeur de retour

Retourne un nombre négatif si `valueA` précède `valueB`, positif si elle la suit et zéro si le collateur les considère équivalentes. Utilisez le signe du résultat, sans supposer qu'il vaut exactement `-1` ou `1`.

## Points d’attention

Le collateur utilise la locale `en-US-u-kn-true`, avec `usage: "sort"`, `sensitivity: "variant"`, `numeric: true` et `ignorePunctuation: false`. Il tient donc compte des différences de casse, d'accents et de ponctuation, et compare les séquences de chiffres numériquement. Ces options ne sont pas configurables. Les règles précises dépendent de l'implémentation et des données de collation du runtime.

Contrairement au tri par défaut de JavaScript et à `DString.sort`, cette comparaison place par exemple `"file2"` avant `"file10"`.

## Voir aussi

- [DArray.sort](/fr/v1/api/lang/array/sort) : utiliser ce comparateur pour trier une copie d'un tableau.
- [DString.sort](/fr/v1/api/lang/string/sort) : trier directement des chaînes selon l'ordre lexicographique JavaScript.
