---
title: "DObject.fromEntries - Référence API Object"
description: "DObject.fromEntries construit un objet à partir d’un itérable de couples clé-valeur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "entry"
  link: "/fr/v1/api/lang/object/entry"
next:
  text: "discriminateEntryKey"
  link: "/fr/v1/api/lang/object/discriminateEntryKey"
---

# fromEntries

`DObject.fromEntries` construit un objet à partir d’un itérable de couples clé-valeur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/fromEntries.ts-->
```

## Syntaxe

```ts
export function fromEntries<
	GenericKey extends DCommon.ObjectKey,
	const GenericEntry extends readonly [GenericKey, unknown],
>(
	entries: Iterable<GenericEntry>,
): FromEntriesOutput<GenericEntry>;
```

`FromEntriesOutput` associe chaque clé au type de valeur correspondant et rend les clés littérales facultatives.

## Paramètres

- `entries` : itérable de couples contenant chacun une clé et sa valeur.

## Valeur de retour

Retourne un nouvel objet associant chaque clé à sa valeur. Le type conserve la correspondance entre les types des clés et des valeurs. Pour des clés littérales, les propriétés sont facultatives car leur présence dans l’itérable n’est pas garantie.

## Points d’attention

Si plusieurs entrées ont la même clé, la dernière valeur l’emporte à l’exécution. Les clés numériques deviennent des chaînes dans l’objet.

## Voir aussi

- [DObject.entries](/fr/v1/api/lang/object/entries) : obtenir les entrées d’un objet.
