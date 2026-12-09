---
title: "DString.stringify - Référence API String"
description: "Documentation de DString.stringify pour les chaînes de caractères."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "to"
  link: "/fr/v1/api/lang/string/to"
next:
  text: "sort"
  link: "/fr/v1/api/lang/string/sort"
---

# stringify

`DString.stringify` produit une représentation textuelle d'une valeur de type quelconque. Elle tente d'abord une sérialisation JSON, utile par exemple pour afficher le contenu structuré d'un événement.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/stringify.ts-->
```

## Syntaxe

```ts
export function stringify(
	value: unknown,
): string;
```

## Paramètres

- `value` : valeur à représenter, y compris une valeur de type `unknown`.

## Valeur de retour

Retourne le résultat de `JSON.stringify` lorsqu'il produit une chaîne. Si cette opération retourne `undefined` ou lève une exception, la fonction utilise `String(value)`. Le type de retour est toujours `string` lorsque l'appel se termine normalement.

## Points d’attention

Le résultat n'est pas nécessairement du JSON valide. Par exemple, un bigint ou une référence circulaire provoque le recours à `String`. La sérialisation JSON peut aussi omettre des propriétés `undefined` ou des fonctions, et applique les méthodes `toJSON` éventuelles. La conversion de secours peut elle-même lever une exception si la valeur refuse la conversion en chaîne.

## Voir aussi

- [DString.to](/fr/v1/api/lang/string/to) : convertir directement une valeur compatible par interpolation et conserver des types littéraux.
