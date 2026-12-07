---
title: "DDataStructure.absolutePath | référence API DataStructure"
description: "DDataStructure.absolutePath construit une contrainte pour un chemin Unix absolu normalisé."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "path"
  link: "/fr/v1/api/lang/dataStructure/path"
next:
  text: "segmentPath"
  link: "/fr/v1/api/lang/dataStructure/segmentPath"
---

# absolutePath

`DDataStructure.absolutePath` construit une contrainte qui exige un chemin Unix absolu normalisé. Associez-la à une structure de chaîne pour vérifier ses valeurs.

Le chemin commence par `/` et respecte les règles de [path](/fr/v1/api/lang/dataStructure/path). La racine `/` est acceptée, mais pas les segments `..`. La chaîne n’est pas normalisée et aucun accès au système de fichiers n’est effectué.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/absolutePath.ts-->
```

## Syntaxe

```ts
export function absolutePath(): AbsolutePathConstraint;
```

## Valeur de retour

Retourne une `AbsolutePathConstraint` compatible avec les structures de chaîne. Le type `StructureValue` inclut la garantie correspondante pour les valeurs validées.

## Voir aussi

- [DDataStructure.string](/fr/v1/api/lang/dataStructure/string) : construire une structure de chaîne.
- [DDataStructure.path](/fr/v1/api/lang/dataStructure/path) : appliquer une autre contrainte aux chaînes.
