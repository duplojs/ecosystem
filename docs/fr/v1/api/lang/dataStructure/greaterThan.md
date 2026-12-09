---
title: "DDataStructure.greaterThan - Référence API DataStructure"
description: "DDataStructure.greaterThan construit une contrainte pour un nombre strictement supérieur à un seuil."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "required"
  link: "/fr/v1/api/lang/dataStructure/required"
next:
  text: "greaterThanOrEqual"
  link: "/fr/v1/api/lang/dataStructure/greaterThanOrEqual"
---

# greaterThan

`DDataStructure.greaterThan` construit une contrainte qui exige un nombre strictement supérieur à un seuil. Associez-la à une structure numérique pour appliquer cette vérification aux valeurs.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/greaterThan.ts-->
```

## Syntaxe

```ts
export function greaterThan<
	GenericThreshold extends number,
>(
	threshold: GenericThreshold,
): GreaterThanConstraint<GenericThreshold>;
```

## Paramètres

- `threshold` : seuil utilisé pour la comparaison.

## Valeur de retour

Retourne une `GreaterThanConstraint` compatible avec les structures numériques. Lorsqu'elle est associée à une structure, `StructureValue` inclut la garantie correspondante dans le type des valeurs validées.

## Voir aussi

- [DDataStructure.number](/fr/v1/api/lang/dataStructure/number) : construire une structure numérique.
- [DDataStructure.greaterThanOrEqual](/fr/v1/api/lang/dataStructure/greaterThanOrEqual) : inclure le seuil inférieur.
