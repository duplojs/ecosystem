---
title: "DDataStructure.lessThanOrEqual - Référence API DataStructure"
description: "DDataStructure.lessThanOrEqual construit une contrainte pour un nombre inférieur ou égal à un seuil."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "lessThan"
  link: "/fr/v1/api/lang/dataStructure/lessThan"
next:
  text: "betweenThan"
  link: "/fr/v1/api/lang/dataStructure/betweenThan"
---

# lessThanOrEqual

`DDataStructure.lessThanOrEqual` construit une contrainte qui exige un nombre inférieur ou égal à un seuil. Associez-la à une structure numérique pour appliquer cette vérification aux valeurs.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/lessThanOrEqual.ts-->
```

## Syntaxe

```ts
export function lessThanOrEqual<
	GenericThreshold extends number,
>(
	threshold: GenericThreshold,
): LessThanOrEqualConstraint<GenericThreshold>;
```

## Paramètres

- `threshold` : seuil utilisé pour la comparaison.

## Valeur de retour

Retourne une `LessThanOrEqualConstraint` compatible avec les structures numériques. Lorsqu'elle est associée à une structure, `StructureValue` inclut la garantie correspondante dans le type des valeurs validées.

## Voir aussi

- [DDataStructure.number](/fr/v1/api/lang/dataStructure/number) : construire une structure numérique.
- [DDataStructure.lessThan](/fr/v1/api/lang/dataStructure/lessThan) : exclure le seuil supérieur.
