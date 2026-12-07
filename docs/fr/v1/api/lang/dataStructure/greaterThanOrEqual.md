---
title: "DDataStructure.greaterThanOrEqual | référence API DataStructure"
description: "DDataStructure.greaterThanOrEqual construit une contrainte pour un nombre supérieur ou égal à un seuil."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "greaterThan"
  link: "/fr/v1/api/lang/dataStructure/greaterThan"
next:
  text: "lessThan"
  link: "/fr/v1/api/lang/dataStructure/lessThan"
---

# greaterThanOrEqual

`DDataStructure.greaterThanOrEqual` construit une contrainte qui exige un nombre supérieur ou égal à un seuil. Associez-la à une structure numérique pour appliquer cette vérification aux valeurs.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/greaterThanOrEqual.ts-->
```

## Syntaxe

```ts
export function greaterThanOrEqual<
	GenericThreshold extends number,
>(
	threshold: GenericThreshold,
): GreaterThanOrEqualConstraint<GenericThreshold>;
```

## Paramètres

- `threshold` : seuil utilisé pour la comparaison.

## Valeur de retour

Retourne une `GreaterThanOrEqualConstraint` compatible avec les structures numériques. Lorsqu'elle est associée à une structure, `StructureValue` inclut la garantie correspondante dans le type des valeurs validées.

## Voir aussi

- [DDataStructure.number](/fr/v1/api/lang/dataStructure/number) : construire une structure numérique.
- [DDataStructure.greaterThan](/fr/v1/api/lang/dataStructure/greaterThan) : exclure le seuil inférieur.
