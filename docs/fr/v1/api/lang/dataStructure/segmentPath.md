---
title: "DDataStructure.segmentPath - Référence API DataStructure"
description: "DDataStructure.segmentPath construit une contrainte pour un segment de chemin."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "absolutePath"
  link: "/fr/v1/api/lang/dataStructure/absolutePath"
next:
  text: "minElements"
  link: "/fr/v1/api/lang/dataStructure/minElements"
---

# segmentPath

`DDataStructure.segmentPath` construit une contrainte qui exige un segment de chemin. Associez-la à une structure de chaîne pour vérifier ses valeurs.

Le segment est non vide, différent de `.` et `..`, et ne contient ni `/` ni caractère nul. Un point au sein d’un nom ou au début de celui-ci est accepté, comme dans `.env`. La chaîne n’est pas modifiée et aucun accès au système de fichiers n’est effectué.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/segmentPath.ts-->
```

## Syntaxe

```ts
export function segmentPath(): SegmentPathConstraint;
```

## Valeur de retour

Retourne une `SegmentPathConstraint` compatible avec les structures de chaîne. Le type `StructureValue` inclut la garantie correspondante pour les valeurs validées.

## Voir aussi

- [DDataStructure.string](/fr/v1/api/lang/dataStructure/string) : construire une structure de chaîne.
- [DDataStructure.path](/fr/v1/api/lang/dataStructure/path) : appliquer une autre contrainte aux chaînes.
