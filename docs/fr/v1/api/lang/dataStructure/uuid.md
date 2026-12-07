---
title: "DDataStructure.uuid | référence API DataStructure"
description: "DDataStructure.uuid construit une contrainte pour un UUID au format reconnu."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "url"
  link: "/fr/v1/api/lang/dataStructure/url"
next:
  text: "path"
  link: "/fr/v1/api/lang/dataStructure/path"
---

# uuid

`DDataStructure.uuid` construit une contrainte qui exige un UUID au format reconnu. Associez-la à une structure de chaîne pour vérifier ses valeurs.

Le format accepte les versions 1 à 8 avec une variante commençant par `8`, `9`, `a` ou `b`, sans distinction de casse pour les chiffres hexadécimaux. Les valeurs entièrement nulles et entièrement composées de `f` minuscules sont aussi acceptées.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/uuid.ts-->
```

## Syntaxe

```ts
export function uuid(): UuidConstraint;
```

## Valeur de retour

Retourne une `UuidConstraint` compatible avec les structures de chaîne. Le type `StructureValue` inclut la garantie correspondante pour les valeurs validées.

## Voir aussi

- [DDataStructure.string](/fr/v1/api/lang/dataStructure/string) : construire une structure de chaîne.
- [DDataStructure.regex](/fr/v1/api/lang/dataStructure/regex) : appliquer une autre contrainte aux chaînes.
