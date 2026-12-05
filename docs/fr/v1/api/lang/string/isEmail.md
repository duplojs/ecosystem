---
title: "DString.isEmail | référence API String"
description: "DString.isEmail vérifie qu’une chaîne respecte le format d’adresse e-mail reconnu."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isNumber"
  link: "/fr/v1/api/lang/string/isNumber"
next:
  text: "isUrl"
  link: "/fr/v1/api/lang/string/isUrl"
---

# isEmail

`DString.isEmail` vérifie qu’une chaîne respecte le format d’adresse e-mail reconnu.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/isEmail.ts-->
```

## Syntaxe

```ts
export function isEmail<
	GenericString extends string,
>(
	string: GenericString,
): string is GenericString & Email;
```

Cette vérification syntaxique ne confirme ni l’existence de la boîte ni la délivrabilité du message.

## Paramètres

- `string` : chaîne à vérifier.

## Valeur de retour

Retourne `true` si la chaîne correspond à l’expression régulière de la bibliothèque. La branche vraie reçoit `Email`. Cette garantie permet notamment à `split` de déduire qu’un découpage sur `@` produit au moins deux fragments.

## Voir aussi

- [DString.split](/fr/v1/api/lang/string/split) : découper l’adresse en exploitant son format.
