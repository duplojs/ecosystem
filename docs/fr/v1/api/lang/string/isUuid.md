---
title: "DString.isUuid | référence API String"
description: "DString.isUuid vérifie qu’une chaîne respecte le format UUID pris en charge."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isUrl"
  link: "/fr/v1/api/lang/string/isUrl"
next:
  text: "slice"
  link: "/fr/v1/api/lang/string/slice"
---

# isUuid

`DString.isUuid` vérifie qu’une chaîne respecte le format UUID pris en charge.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/isUuid.ts-->
```

## Syntaxe

```ts
export function isUuid<
	GenericString extends string,
>(
	string: GenericString,
): string is GenericString & Uuid;
```

## Paramètres

- `string` : chaîne à vérifier.

## Valeur de retour

Retourne `true` si la chaîne correspond à l’expression régulière UUID. La branche vraie reçoit `Uuid`. Un découpage sur `-` produit alors au moins cinq fragments. Les versions 1 à 8 avec une variante reconnue acceptent les chiffres hexadécimaux en minuscules ou en majuscules. La valeur entièrement nulle et la valeur entièrement composée de `f` minuscules sont aussi acceptées.

## Voir aussi

- [DString.split](/fr/v1/api/lang/string/split) : découper un UUID selon ses séparateurs.
