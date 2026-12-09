---
title: "DDataStructure.stringLengthEqual - Référence API DataStructure"
description: "DDataStructure.stringLengthEqual construit une contrainte pour une longueur exacte."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "maxCharacters"
  link: "/fr/v1/api/lang/dataStructure/maxCharacters"
next:
  text: "allowedCharacters"
  link: "/fr/v1/api/lang/dataStructure/allowedCharacters"
---

# stringLengthEqual

`DDataStructure.stringLengthEqual` construit une contrainte qui exige une longueur exacte. Associez-la à une structure de chaîne pour vérifier ses valeurs.

La longueur doit être égale à `length`. Elle correspond à la propriété JavaScript `length`, exprimée en unités de code UTF-16.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/stringLengthEqual.ts-->
```

## Syntaxe

```ts
export function stringLengthEqual<
	GenericLength extends number,
>(
	length: GenericLength,
): StringLengthEqualConstraint<GenericLength>;
```

## Paramètres

- `length` : longueur attendue.

## Valeur de retour

Retourne une `StringLengthEqualConstraint` compatible avec les structures de chaîne. Le type `StructureValue` inclut la garantie correspondante pour les valeurs validées.

## Voir aussi

- [DDataStructure.string](/fr/v1/api/lang/dataStructure/string) : construire une structure de chaîne.
- [DDataStructure.minCharacters](/fr/v1/api/lang/dataStructure/minCharacters) : appliquer une autre contrainte aux chaînes.
