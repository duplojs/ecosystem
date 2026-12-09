---
title: "DCommon.toRegExp - Référence API Common"
description: "DCommon.toRegExp construit une expression régulière de correspondance exacte."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "escapeRegExp"
  link: "/fr/v1/api/lang/common/escapeRegExp"
next:
  text: "stringToBytes"
  link: "/fr/v1/api/lang/common/stringToBytes"
---

# toRegExp

`DCommon.toRegExp` transforme une chaîne ou un tuple non vide de chaînes en expression régulière de correspondance exacte. Une `RegExp` fournie est conservée.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/toRegExp/index.ts-->
```

## Syntaxe

```ts
export function toRegExp(
	input: string | AnyTuple<string> | RegExp,
): RegExp;

export type AnyTuple<GenericValue> = readonly [GenericValue, ...GenericValue[]];
```

## Paramètres

- `input` : chaîne, tuple non vide de chaînes, ou expression régulière existante.

## Valeur de retour

Retourne une `RegExp`. Une chaîne produit un motif ancré au début et à la fin. Un tuple produit une alternative ancrée qui correspond exactement à l’une de ses chaînes. Les chaînes sont échappées avec `escapeRegExp` avant la construction du motif. Une `RegExp` est retournée telle quelle, avec ses drapeaux et son identité.

## Points d’attention

Les expressions créées à partir de chaînes n’ont aucun drapeau. Pour configurer des drapeaux ou un motif non littéral, construisez une `RegExp` et transmettez-la. `escapeRegExp` permet aussi d’insérer du texte littéral dans une partie d’un motif personnalisé.

TypeScript refuse notamment un tableau ordinaire potentiellement vide. Hors contrat TypeScript, la fonction ne vérifie pas que l’entrée est conforme : un tableau vide produit `^(?:)$`, tandis qu’une valeur qui n’est ni chaîne ni tableau est retournée telle quelle.

## Exemples complémentaires

### Plusieurs valeurs ou une expression existante

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/toRegExp/usage.ts-->
```

## Voir aussi

- [DCommon.escapeRegExp](/fr/v1/api/lang/common/escapeRegExp) : échapper un fragment pour un motif personnalisé.
