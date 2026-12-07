---
title: "DDataStructure.maxCharacters | référence API DataStructure"
description: "DDataStructure.maxCharacters construit une contrainte pour une longueur maximale."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "minCharacters"
  link: "/fr/v1/api/lang/dataStructure/minCharacters"
next:
  text: "stringLengthEqual"
  link: "/fr/v1/api/lang/dataStructure/stringLengthEqual"
---

# maxCharacters

`DDataStructure.maxCharacters` construit une contrainte qui exige une longueur maximale. Associez-la à une structure de chaîne pour vérifier ses valeurs.

La longueur doit être inférieure ou égale à `max`. Elle correspond à la propriété JavaScript `length`, exprimée en unités de code UTF-16.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/maxCharacters.ts-->
```

## Syntaxe

```ts
export function maxCharacters<
	GenericMax extends number,
>(
	max: GenericMax,
): MaxCharactersConstraint<GenericMax>;
```

## Paramètres

- `max` : maximum inclus pour la longueur.

## Valeur de retour

Retourne une `MaxCharactersConstraint` compatible avec les structures de chaîne. Le type `StructureValue` inclut la garantie correspondante pour les valeurs validées.

## Voir aussi

- [DDataStructure.string](/fr/v1/api/lang/dataStructure/string) : construire une structure de chaîne.
- [DDataStructure.minCharacters](/fr/v1/api/lang/dataStructure/minCharacters) : appliquer une autre contrainte aux chaînes.
