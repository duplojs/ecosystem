---
title: "DDataStructure.integer - Référence API DataStructure"
description: "DDataStructure.integer construit une contrainte pour un nombre entier."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "notZero"
  link: "/fr/v1/api/lang/dataStructure/notZero"
next:
  text: "safe"
  link: "/fr/v1/api/lang/dataStructure/safe"
---

# integer

`DDataStructure.integer` construit une contrainte qui exige un nombre entier. Associez-la à une structure numérique pour appliquer cette vérification aux valeurs.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/integer/index.ts-->
```

## Syntaxe

```ts
export function integer(): IntegerConstraint;
```

## Valeur de retour

Retourne une `IntegerConstraint` compatible avec les structures numériques. Lorsqu'elle est associée à une structure, `StructureValue` inclut la garantie correspondante dans le type des valeurs validées.

## Exemples complémentaires

### Valider une quantité entière positive

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/integer/positive.ts-->
```

## Voir aussi

- [DDataStructure.number](/fr/v1/api/lang/dataStructure/number) : construire une structure numérique.
- [DDataStructure.safe](/fr/v1/api/lang/dataStructure/safe) : contraindre la valeur aux bornes de précision sûre.
