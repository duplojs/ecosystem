---
title: "DString.isUrl - Référence API String"
description: "DString.isUrl vérifie qu’une chaîne peut être analysée comme URL absolue."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isEmail"
  link: "/fr/v1/api/lang/string/isEmail"
next:
  text: "isUuid"
  link: "/fr/v1/api/lang/string/isUuid"
---

# isUrl

`DString.isUrl` vérifie qu’une chaîne peut être analysée comme URL absolue.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/isUrl.ts-->
```

## Syntaxe

```ts
export function isUrl<
	GenericValue extends string,
>(
	string: GenericValue,
): string is GenericValue & Url;
```

## Paramètres

- `string` : chaîne à vérifier.

## Valeur de retour

Retourne `true` si `new URL(string)` réussit. La branche vraie reçoit la contrainte `Url`. La fonction accepte les protocoles pris en charge par le constructeur et ne vérifie pas que la ressource existe.

## Voir aussi

- [DString.isEmail](/fr/v1/api/lang/string/isEmail) : vérifier un autre format de chaîne.
