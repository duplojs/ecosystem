---
title: "DObject.entry - Référence API Object"
description: "DObject.entry construit un couple clé-valeur utilisable comme entrée d’objet."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "entries"
  link: "/fr/v1/api/lang/object/entries"
next:
  text: "fromEntries"
  link: "/fr/v1/api/lang/object/fromEntries"
---

# entry

`DObject.entry` construit un couple clé-valeur utilisable comme entrée d’objet.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/entry.ts-->
```

## Syntaxe

```ts
export function entry<
	GenericKey extends DCommon.ObjectKey,
	GenericValue extends unknown,
>(
	key: GenericKey,
	value: GenericValue,
): readonly [GenericKey, GenericValue];
```

## Paramètres

- `key` : clé de propriété, chaîne, nombre ou symbole.
- `value` : valeur associée.

## Valeur de retour

Retourne un tuple en lecture seule dont les types correspondent à la clé et à la valeur fournies.

## Voir aussi

- [DObject.fromEntries](/fr/v1/api/lang/object/fromEntries) : construire un objet à partir de plusieurs entrées.
