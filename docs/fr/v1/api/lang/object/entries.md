---
title: "DObject.entries | référence API Object"
description: "DObject.entries transforme un objet en tableau d’entrées associant chaque clé à sa valeur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "to"
  link: "/fr/v1/api/lang/object/to"
next:
  text: "entry"
  link: "/fr/v1/api/lang/object/entry"
---

# entries

`DObject.entries` transforme un objet en tableau d’entrées associant chaque clé à sa valeur. Le type conserve la correspondance entre chaque clé connue et le type de sa valeur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/entries.ts-->
```

## Syntaxe

```ts
export function entries<
	GenericObject extends object,
>(
	object: GenericObject,
): DCommon.SimplifyTopLevel<GetEntries<GenericObject>>;
```

`GetEntries` calcule l’union des couples correspondant aux propriétés de l’objet et adapte le cas des tableaux.

## Paramètres

- `object` : objet dont les propriétés sont parcourues.

## Valeur de retour

Retourne un tableau en lecture seule de couples en lecture seule. Pour un objet, ses éléments forment une union de couples clé-valeur. Les clés numériques deviennent des chaînes. Pour un tableau, les clés sont des chaînes numériques et les valeurs ont le type des éléments.

## Points d’attention

Le parcours inclut les propriétés énumérables héritées et ignore les symboles ainsi que les clés runtime internes des kinds DuploJS. Le type statique peut ne pas décrire toutes les propriétés présentes à l’exécution.

## Voir aussi

- [DObject.fromEntries](/fr/v1/api/lang/object/fromEntries) : reconstruire un objet à partir des entrées.
