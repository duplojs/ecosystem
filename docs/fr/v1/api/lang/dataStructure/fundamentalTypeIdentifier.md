---
title: "DDataStructure.fundamentalTypeIdentifier | référence API DataStructure"
description: "Identifier un type fondamental DataStructure par son kind avec DDataStructure.fundamentalTypeIdentifier."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isNullStructure"
  link: "/fr/v1/api/lang/dataStructure/isNullStructure"
next:
  text: "typeIdentifier"
  link: "/fr/v1/api/lang/dataStructure/typeIdentifier"
---

# fundamentalTypeIdentifier

`DDataStructure.fundamentalTypeIdentifier` identifie un type fondamental à partir de son kind. Il permet d’affiner un objet générique pour accéder aux informations propres à la variante reconnue.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/fundamentalTypeIdentifier.ts-->
```

## Syntaxe

```ts
export const fundamentalTypeIdentifier: DKind.KindIdentifier<
	FundamentalType,
	FundamentalTypes
>;
```

L’identifieur accepte les formes `(fundamentalType, kind)` et `(kind)(fundamentalType)`.

## Paramètres

- `fundamentalType` : objet à identifier. Le prédicat accepte également une entrée de type générique.
- `kind` : kind recherché ou tableau de kinds. Dans un tableau, tous les kinds doivent être présents. Un tableau vide réussit.

## Valeur de retour

Retourne `true` si l’objet porte tous les kinds demandés, sinon `false`. Dans la branche vraie, TypeScript affine l’entrée vers les variantes compatibles, comme `TheString` dans l’exemple. La forme curifiée retourne un prédicat à appliquer à l’entrée.

## Points d’attention

La vérification porte sur les kinds présents. Elle ne valide ni une donnée décrite par une structure ni les autres propriétés de l’objet.

## Voir aussi

- [DKind.createKindIdentifier](/fr/v1/api/lang/kind/createKindIdentifier) : comprendre le contrat commun aux identifieurs de kinds.
- [DDataStructure.typeStructureIdentifier](/fr/v1/api/lang/dataStructure/typeStructureIdentifier) : affiner une structure de type selon le kind de son type.
