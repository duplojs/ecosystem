---
title: "DDataStructure.unwrapLazy | référence API DataStructure"
description: "DDataStructure.unwrapLazy : résout une structure différée et retourne la structure qu’elle contient."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "lazy"
  link: "/fr/v1/api/lang/dataStructure/lazy"
next:
  text: "extend"
  link: "/fr/v1/api/lang/dataStructure/extend"
---

# unwrapLazy

`DDataStructure.unwrapLazy` résout une structure différée et retourne la structure qu’elle contient. Cette fonction récupère la structure elle-même, pas une donnée validée.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/unwrapLazy.ts-->
```

## Syntaxe

```ts
export function unwrapLazy<
	GenericStructure extends Structure,
>(
	structure: GenericStructure,
): Structure<StructureValue<GenericStructure>>;
```

## Paramètres

- `structure` : structure à résoudre. Si elle n’est pas différée, elle est retournée telle quelle.

## Valeur de retour

Retourne une `Structure` dont la valeur a le même type que celle de la structure passée. Le type de retour ne conserve pas le type spécifique de la structure interne.

## Voir aussi

- [DDataStructure.lazy](/fr/v1/api/lang/dataStructure/lazy) : Construire une structure différée.
