---
title: "DString.isNotEmpty | référence API String"
description: "DString.isNotEmpty vérifie qu’une chaîne contient au moins une unité de code UTF-16."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "extractAll"
  link: "/fr/v1/api/lang/string/extractAll"
next:
  text: "lengthEqual"
  link: "/fr/v1/api/lang/string/lengthEqual"
---

# isNotEmpty

`DString.isNotEmpty` vérifie qu’une chaîne contient au moins une unité de code UTF-16.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/isNotEmpty.ts-->
```

## Syntaxe

```ts
export function isNotEmpty<
	GenericValue extends string,
>(
	string: GenericValue,
): string is GenericValue & NotEmpty;
```

## Paramètres

- `string` : chaîne à vérifier.

## Valeur de retour

Retourne `true` si la chaîne n’est pas vide. Dans cette branche, la valeur reçoit `NotEmpty`, qui est une longueur minimale de 1. Les opérations suivantes peuvent exploiter cette garantie. Les espaces seuls ne rendent pas la chaîne vide.

## Voir aussi

- [DString.first](/fr/v1/api/lang/string/first) : lire le premier caractère.
