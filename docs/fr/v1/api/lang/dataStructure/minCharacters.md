---
title: "DDataStructure.minCharacters | référence API DataStructure"
description: "DDataStructure.minCharacters construit une contrainte pour une longueur minimale."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "notEmpty"
  link: "/fr/v1/api/lang/dataStructure/notEmpty"
next:
  text: "maxCharacters"
  link: "/fr/v1/api/lang/dataStructure/maxCharacters"
---

# minCharacters

`DDataStructure.minCharacters` construit une contrainte qui exige une longueur minimale. Associez-la à une structure de chaîne pour vérifier ses valeurs.

La longueur doit être supérieure ou égale à `min`. Elle correspond à la propriété JavaScript `length`, exprimée en unités de code UTF-16.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/minCharacters.ts-->
```

## Syntaxe

```ts
export function minCharacters<
	GenericMin extends number,
>(
	min: GenericMin,
): MinCharactersConstraint<GenericMin>;
```

## Paramètres

- `min` : minimum inclus pour la longueur.

## Valeur de retour

Retourne une `MinCharactersConstraint` compatible avec les structures de chaîne. Le type `StructureValue` inclut la garantie correspondante pour les valeurs validées.

## Voir aussi

- [DDataStructure.string](/fr/v1/api/lang/dataStructure/string) : construire une structure de chaîne.
- [DDataStructure.maxCharacters](/fr/v1/api/lang/dataStructure/maxCharacters) : appliquer une autre contrainte aux chaînes.
