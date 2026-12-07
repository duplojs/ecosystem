---
title: "DDataStructure.odd | référence API DataStructure"
description: "DDataStructure.odd construit une contrainte pour un nombre dont le reste de la division par deux est non nul."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "even"
  link: "/fr/v1/api/lang/dataStructure/even"
next:
  text: "multipleOf"
  link: "/fr/v1/api/lang/dataStructure/multipleOf"
---

# odd

`DDataStructure.odd` construit une contrainte qui exige un nombre dont le reste de la division par deux est non nul. Associez-la à une structure numérique pour appliquer cette vérification aux valeurs.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/odd.ts-->
```

## Syntaxe

```ts
export function odd(): OddConstraint;
```

## Valeur de retour

Retourne une `OddConstraint` compatible avec les structures numériques. Lorsqu'elle est associée à une structure, `StructureValue` inclut la garantie correspondante dans le type des valeurs validées.

## Points d’attention

Le test utilise `value % 2 !== 0`. Il accepte les entiers impairs négatifs et aussi les fractions. Ajoutez `integer()` pour exiger un entier impair.

## Voir aussi

- [DDataStructure.number](/fr/v1/api/lang/dataStructure/number) : construire une structure numérique.
- [DDataStructure.even](/fr/v1/api/lang/dataStructure/even) : vérifier un reste nul par deux.
