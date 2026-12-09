---
title: "DDataStructure.notEmpty - Référence API DataStructure"
description: "DDataStructure.notEmpty construit une contrainte pour une chaîne non vide."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "multipleOf"
  link: "/fr/v1/api/lang/dataStructure/multipleOf"
next:
  text: "minCharacters"
  link: "/fr/v1/api/lang/dataStructure/minCharacters"
---

# notEmpty

`DDataStructure.notEmpty` construit une contrainte qui exige une chaîne non vide. Associez-la à une structure de chaîne pour vérifier ses valeurs.

Une chaîne contenant seulement des espaces est acceptée.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/notEmpty.ts-->
```

## Syntaxe

```ts
export function notEmpty(): NotEmptyConstraint;
```

## Valeur de retour

Retourne une `NotEmptyConstraint` compatible avec les structures de chaîne. Le type `StructureValue` inclut la garantie correspondante pour les valeurs validées.

## Voir aussi

- [DDataStructure.string](/fr/v1/api/lang/dataStructure/string) : construire une structure de chaîne.
- [DDataStructure.trimmed](/fr/v1/api/lang/dataStructure/trimmed) : appliquer une autre contrainte aux chaînes.
