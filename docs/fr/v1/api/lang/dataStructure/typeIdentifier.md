---
title: "DDataStructure.typeIdentifier - Référence API DataStructure"
description: "Identifier un type DataStructure par son kind avec DDataStructure.typeIdentifier."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "fundamentalTypeIdentifier"
  link: "/fr/v1/api/lang/dataStructure/fundamentalTypeIdentifier"
next:
  text: "structureIdentifier"
  link: "/fr/v1/api/lang/dataStructure/structureIdentifier"
---

# typeIdentifier

`DDataStructure.typeIdentifier` identifie un type à partir de son kind. Il permet d’affiner un objet générique pour accéder aux informations propres à la variante reconnue.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/typeIdentifier.ts-->
```

## Syntaxe

```ts
export const typeIdentifier: DKind.KindIdentifier<
	Type,
	Types
>;
```

L’identifieur accepte les formes `(type, kind)` et `(kind)(type)`.

## Paramètres

- `type` : objet à identifier. Le prédicat accepte également une entrée de type générique.
- `kind` : kind recherché ou tableau de kinds. Dans un tableau, tous les kinds doivent être présents. Un tableau vide réussit.

## Valeur de retour

Retourne `true` si l’objet porte tous les kinds demandés, sinon `false`. Dans la branche vraie, TypeScript affine l’entrée vers les variantes compatibles, comme `StringLiteralType` dans l’exemple. La forme curifiée retourne un prédicat à appliquer à l’entrée.

## Points d’attention

La vérification porte sur les kinds présents. Elle ne valide ni une donnée décrite par une structure ni les autres propriétés de l’objet.

## Voir aussi

- [DKind.createKindIdentifier](/fr/v1/api/lang/kind/createKindIdentifier) : comprendre le contrat commun aux identifieurs de kinds.
- [DDataStructure.typeStructureIdentifier](/fr/v1/api/lang/dataStructure/typeStructureIdentifier) : affiner une structure de type selon le kind de son type.
