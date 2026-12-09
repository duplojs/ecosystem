---
title: "DDataStructure.path - Référence API DataStructure"
description: "DDataStructure.path construit une contrainte pour un chemin Unix normalisé."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "uuid"
  link: "/fr/v1/api/lang/dataStructure/uuid"
next:
  text: "absolutePath"
  link: "/fr/v1/api/lang/dataStructure/absolutePath"
---

# path

`DDataStructure.path` construit une contrainte qui exige un chemin Unix normalisé. Associez-la à une structure de chaîne pour vérifier ses valeurs.

Le chemin est relatif ou absolu, non vide et sans caractère nul, séparateur `/` répété ou `/` final, sauf pour la racine `/`. Le segment `.` est accepté seul. Les segments `..` ne sont acceptés qu’au début d’un chemin relatif et sont interdits dans un chemin absolu. La barre inverse est un caractère ordinaire. La chaîne n’est pas normalisée et aucun accès au système de fichiers n’est effectué.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/path.ts-->
```

## Syntaxe

```ts
export function path(): PathConstraint;
```

## Valeur de retour

Retourne une `PathConstraint` compatible avec les structures de chaîne. Le type `StructureValue` inclut la garantie correspondante pour les valeurs validées.

## Voir aussi

- [DDataStructure.string](/fr/v1/api/lang/dataStructure/string) : construire une structure de chaîne.
- [DDataStructure.absolutePath](/fr/v1/api/lang/dataStructure/absolutePath) : appliquer une autre contrainte aux chaînes.
