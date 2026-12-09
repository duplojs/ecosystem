---
title: "DDataStructure.createCodecs - Référence API DataStructure"
description: "DDataStructure.createCodecs regroupe plusieurs codecs dans un contexte réutilisable par les structures."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createCodec"
  link: "/fr/v1/api/lang/dataStructure/createCodec"
next:
  text: "isOptional"
  link: "/fr/v1/api/lang/dataStructure/isOptional"
---

# createCodecs

`DDataStructure.createCodecs` regroupe plusieurs codecs dans un contexte réutilisable par les structures. Chaque codec est retrouvé par son type fondamental lors du parcours de la donnée.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/createCodecs.ts-->
```

## Syntaxe

```ts
export function createCodecs<
	GenericDefinition extends Record<string, Codec>,
>(
	definition: GenericDefinition & ForbiddenDuplicateFundamentalType<GenericDefinition>,
): Codecs<GenericDefinition>;
```

## Paramètres

- `definition` : objet nommé de codecs. Un même type fondamental ne peut apparaître qu’une fois dans ce contexte.

## Valeur de retour

Retourne un objet `Codecs` qui conserve les codecs dans `definition` et leur contexte de recherche. Le type de la représentation encodée est déduit des codecs et de la structure.

Dans cet exemple, les codecs fournis sont réassemblés pour convertir les nombres et les booléens, tout en laissant les autres types inchangés. Pour une présentation des ensembles fournis et de la création d’un codec, consultez [createCodec](/fr/v1/api/lang/dataStructure/createCodec).

## Voir aussi

- [DDataStructure.createCodec](/fr/v1/api/lang/dataStructure/createCodec) : définir une conversion pour un type fondamental.
