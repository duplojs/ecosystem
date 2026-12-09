---
title: "DObject.values - Référence API Object"
description: "DObject.values retourne les valeurs des propriétés propres d’un objet."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "keys"
  link: "/fr/v1/api/lang/object/keys"
next:
  text: "countKeys"
  link: "/fr/v1/api/lang/object/countKeys"
---

# values

`DObject.values` extrait les valeurs des propriétés propres énumérables d’un objet. Le type des éléments conserve l’union des types des propriétés.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/values.ts-->
```

## Syntaxe

```ts
export function values<
	GenericObject extends Record<string, DCommon.AnyValue>,
>(
	object: GenericObject,
): readonly GenericObject[keyof GenericObject][];
```

## Paramètres

- `object` : objet dont les valeurs sont extraites.

## Valeur de retour

Retourne un tableau en lecture seule dont les éléments ont pour type l’union des types des propriétés de `object`. Cela préserve notamment les types distincts des propriétés d’un objet hétérogène.

## Points d’attention

Comme `Object.values`, la fonction ne parcourt que les propriétés propres énumérables à clé chaîne. Elle exclut aussi les clés runtime internes des kinds DuploJS. Les propriétés héritées, non énumérables et les symboles sont ignorés.

## Voir aussi

- [DObject.keys](/fr/v1/api/lang/object/keys) : obtenir les clés énumérables.
- [DObject.entries](/fr/v1/api/lang/object/entries) : obtenir les couples clé et valeur.
