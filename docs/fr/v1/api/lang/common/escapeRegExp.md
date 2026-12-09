---
title: "DCommon.escapeRegExp - Référence API Common"
description: "DCommon.escapeRegExp échappe du texte pour une expression régulière."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createInterpolation"
  link: "/fr/v1/api/lang/common/createInterpolation"
next:
  text: "toRegExp"
  link: "/fr/v1/api/lang/common/toRegExp"
---

# escapeRegExp

`DCommon.escapeRegExp` échappe les caractères d’une chaîne qui pourraient être interprétés dans une expression régulière. Le résultat peut être inséré dans un motif pour rechercher le texte littéralement.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/escapeRegExp.ts-->
```

## Syntaxe

```ts
export function escapeRegExp<
	GenericInput extends string,
>(
	input: GenericInput,
): string;
```

## Paramètres

- `input` : texte à insérer littéralement dans un motif.

## Valeur de retour

Retourne une chaîne dont les caractères spéciaux, ainsi que les espaces, sont précédés d’une barre oblique inverse. La fonction échappe aussi `,` et `#`. Le résultat est un fragment de motif, pas une `RegExp` complète.

## Voir aussi

- [DCommon.toRegExp](/fr/v1/api/lang/common/toRegExp) : créer une expression de correspondance exacte en échappant automatiquement le texte.
- [DString.extract](/fr/v1/api/lang/string/extract) : extraire une correspondance dans une chaîne.
