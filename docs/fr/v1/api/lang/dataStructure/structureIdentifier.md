---
title: "DDataStructure.structureIdentifier | référence API DataStructure"
description: "Identifier un structure DataStructure par son kind avec DDataStructure.structureIdentifier."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "typeIdentifier"
  link: "/fr/v1/api/lang/dataStructure/typeIdentifier"
next:
  text: "constraintIdentifier"
  link: "/fr/v1/api/lang/dataStructure/constraintIdentifier"
---

# structureIdentifier

`DDataStructure.structureIdentifier` identifie un structure à partir de son kind. Il permet d’affiner un objet générique pour accéder aux informations propres à la variante reconnue.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/structureIdentifier.ts-->
```

## Syntaxe

```ts
export const structureIdentifier: DKind.KindIdentifier<
	Structure,
	Structures
>;
```

L’identifieur accepte les formes `(structure, kind)` et `(kind)(structure)`.

## Paramètres

- `structure` : objet à identifier. Le prédicat accepte également une entrée de type générique.
- `kind` : kind recherché ou tableau de kinds. Dans un tableau, tous les kinds doivent être présents. Un tableau vide réussit.

## Valeur de retour

Retourne `true` si l’objet porte tous les kinds demandés, sinon `false`. Dans la branche vraie, TypeScript affine l’entrée vers les variantes compatibles, comme `ObjectStructure` dans l’exemple. La forme curifiée retourne un prédicat à appliquer à l’entrée.

## Points d’attention

La vérification porte sur les kinds présents. Elle ne valide ni une donnée décrite par une structure ni les autres propriétés de l’objet.

## Voir aussi

- [DKind.createKindIdentifier](/fr/v1/api/lang/kind/createKindIdentifier) : comprendre le contrat commun aux identifieurs de kinds.
- [DDataStructure.typeStructureIdentifier](/fr/v1/api/lang/dataStructure/typeStructureIdentifier) : affiner une structure de type selon le kind de son type.
