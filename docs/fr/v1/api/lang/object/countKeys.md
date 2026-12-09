---
title: "DObject.countKeys - Référence API Object"
description: "DObject.countKeys compte les propriétés propres énumérables d’un objet."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "values"
  link: "/fr/v1/api/lang/object/values"
next:
  text: "hasKeys"
  link: "/fr/v1/api/lang/object/hasKeys"
---

# countKeys

`DObject.countKeys` compte les propriétés propres énumérables à clé chaîne d’un objet.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/countKeys.ts-->
```

## Syntaxe

```ts
export function countKeys<
	GenericObject extends object,
>(
	object: GenericObject,
): number;
```

## Paramètres

- `object` : objet dont les propriétés sont comptées.

## Valeur de retour

Retourne le nombre de clés comptées à l’exécution, sous le type `number`.

## Points d’attention

Comme `Object.keys`, la fonction ignore les propriétés héritées, non énumérables et les symboles. Elle exclut aussi les clés runtime internes des kinds DuploJS. Une propriété présente avec la valeur `undefined` est comptée si elle est énumérable.

## Voir aussi

- [DObject.keys](/fr/v1/api/lang/object/keys) : obtenir les clés, y compris les clés énumérables héritées.
- [DObject.hasKeys](/fr/v1/api/lang/object/hasKeys) : vérifier que certaines propriétés sont définies.
