---
title: "DDataStructure.multipleOf - Référence API DataStructure"
description: "DDataStructure.multipleOf construit une contrainte pour un nombre dont le reste de la division par un diviseur est nul."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "odd"
  link: "/fr/v1/api/lang/dataStructure/odd"
next:
  text: "notEmpty"
  link: "/fr/v1/api/lang/dataStructure/notEmpty"
---

# multipleOf

`DDataStructure.multipleOf` construit une contrainte qui exige un nombre dont le reste de la division par un diviseur est nul. Associez-la à une structure numérique pour appliquer cette vérification aux valeurs.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/multipleOf.ts-->
```

## Syntaxe

```ts
export function multipleOf<
	GenericMultiple extends number,
>(
	multiple: GenericMultiple,
): MultipleOfConstraint<GenericMultiple>;
```

## Paramètres

- `multiple` : diviseur utilisé pour vérifier le reste.

## Valeur de retour

Retourne une `MultipleOfConstraint` compatible avec les structures numériques. Lorsqu'elle est associée à une structure, `StructureValue` inclut la garantie correspondante dans le type des valeurs validées.

## Points d’attention

Le test utilise `value % multiple === 0`. Avec un diviseur nul, aucune valeur ne satisfait la contrainte. Pour les nombres décimaux, le reste dépend de la précision des calculs JavaScript.

## Voir aussi

- [DDataStructure.number](/fr/v1/api/lang/dataStructure/number) : construire une structure numérique.
- [DDataStructure.even](/fr/v1/api/lang/dataStructure/even) : vérifier un reste nul par deux.
