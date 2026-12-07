---
title: "DDataStructure.lessThan | référence API DataStructure"
description: "DDataStructure.lessThan construit une contrainte pour un nombre strictement inférieur à un seuil."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "greaterThanOrEqual"
  link: "/fr/v1/api/lang/dataStructure/greaterThanOrEqual"
next:
  text: "lessThanOrEqual"
  link: "/fr/v1/api/lang/dataStructure/lessThanOrEqual"
---

# lessThan

`DDataStructure.lessThan` construit une contrainte qui exige un nombre strictement inférieur à un seuil. Associez-la à une structure numérique pour appliquer cette vérification aux valeurs.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/lessThan.ts-->
```

## Syntaxe

```ts
export function lessThan<
	GenericThreshold extends number,
>(
	threshold: GenericThreshold,
): LessThanConstraint<GenericThreshold>;
```

## Paramètres

- `threshold` : seuil utilisé pour la comparaison.

## Valeur de retour

Retourne une `LessThanConstraint` compatible avec les structures numériques. Lorsqu'elle est associée à une structure, `StructureValue` inclut la garantie correspondante dans le type des valeurs validées.

## Voir aussi

- [DDataStructure.number](/fr/v1/api/lang/dataStructure/number) : construire une structure numérique.
- [DDataStructure.lessThanOrEqual](/fr/v1/api/lang/dataStructure/lessThanOrEqual) : inclure le seuil supérieur.
