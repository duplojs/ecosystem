---
title: "DDataStructure.url | référence API DataStructure"
description: "DDataStructure.url construit une contrainte pour une URL acceptée par le constructeur JavaScript."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "email"
  link: "/fr/v1/api/lang/dataStructure/email"
next:
  text: "uuid"
  link: "/fr/v1/api/lang/dataStructure/uuid"
---

# url

`DDataStructure.url` construit une contrainte qui exige une URL acceptée par le constructeur JavaScript. Associez-la à une structure de chaîne pour vérifier ses valeurs.

La vérification utilise `new URL(value)` sans base. Une URL relative seule est refusée. Les protocoles acceptés ne se limitent pas à HTTP et HTTPS, et la vérification ne contacte pas la ressource.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/url.ts-->
```

## Syntaxe

```ts
export function url(): UrlConstraint;
```

## Valeur de retour

Retourne une `UrlConstraint` compatible avec les structures de chaîne. Le type `StructureValue` inclut la garantie correspondante pour les valeurs validées.

## Voir aussi

- [DDataStructure.string](/fr/v1/api/lang/dataStructure/string) : construire une structure de chaîne.
- [DDataStructure.email](/fr/v1/api/lang/dataStructure/email) : appliquer une autre contrainte aux chaînes.
