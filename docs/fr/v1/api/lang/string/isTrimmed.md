---
title: "DString.isTrimmed - Référence API String"
description: "DString.isTrimmed vérifie qu’une chaîne ne possède aucun blanc à ses extrémités."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isComposedOf"
  link: "/fr/v1/api/lang/string/isComposedOf"
next:
  text: "isIn"
  link: "/fr/v1/api/lang/string/isIn"
---

# isTrimmed

`DString.isTrimmed` vérifie qu’une chaîne ne possède aucun blanc à ses extrémités.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/isTrimmed.ts-->
```

## Syntaxe

```ts
export function isTrimmed<
	GenericString extends string,
>(input: GenericString): input is GenericString & Trimmed;
```

## Paramètres

- `input` : chaîne à vérifier.

## Valeur de retour

Retourne `true` si `input.trim()` est identique à `input`. La branche vraie reçoit la contrainte `Trimmed`. La chaîne vide satisfait cette vérification et les blancs internes sont conservés.

## Voir aussi

- [DString.trim](/fr/v1/api/lang/string/trim) : supprimer les blancs aux extrémités.
