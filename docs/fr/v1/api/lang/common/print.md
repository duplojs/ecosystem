---
title: "DCommon.print | référence API Common"
description: "DCommon.print : affiche une valeur et la retourne."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "tap"
  link: "/fr/v1/api/lang/common/tap"
next:
  text: "forwardLog"
  link: "/fr/v1/api/lang/common/forwardLog"
---

# print

`DCommon.print` affiche une valeur dans la console et la retourne inchangée. Placé dans un pipe, il permet d’observer une étape sans remplacer la valeur transmise.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/print/index.ts-->
```

## Syntaxe

```ts
export function print<
	const GenericInput,
>(input: GenericInput, params?: PrintParams): GenericInput;

export type PrintParams =
	| "info"
	| "warn"
	| "error"
	| { columns: string[]; depth?: never }
	| { depth: number | null; columns?: never };
```

## Paramètres

- `input` : valeur à afficher.
- `params` : sortie choisie. `"info"` est utilisé par défaut. `"warn"` et `"error"` choisissent les méthodes correspondantes. `{ columns }` utilise `console.table` et `{ depth }` utilise `console.dir`. Une profondeur `null` est illimitée.

## Valeur de retour

Retourne `input` avec son type et sa référence d’origine. Les options changent seulement l’affichage.

Pour utiliser des options dans un pipe, employer une callback telle que `(value) => DCommon.print(value, "warn")`.

## Exemples complémentaires

### Choisir la sortie

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/print/usage.ts-->
```

## Voir aussi

- [DCommon.forwardLog](/fr/v1/api/lang/common/forwardLog) : afficher avec console.log.
- [DCommon.tap](/fr/v1/api/lang/common/tap) : exécuter un traitement secondaire.
