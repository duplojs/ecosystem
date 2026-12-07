---
title: "DDataStructure.betweenThanOrEqual | référence API DataStructure"
description: "DDataStructure.betweenThanOrEqual construit une contrainte pour un nombre compris entre deux bornes incluses."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "betweenThan"
  link: "/fr/v1/api/lang/dataStructure/betweenThan"
next:
  text: "positive"
  link: "/fr/v1/api/lang/dataStructure/positive"
---

# betweenThanOrEqual

`DDataStructure.betweenThanOrEqual` construit une contrainte qui exige un nombre compris entre deux bornes incluses. Associez-la à une structure numérique pour appliquer cette vérification aux valeurs.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/betweenThanOrEqual.ts-->
```

## Syntaxe

```ts
export function betweenThanOrEqual<
	GenericGreater extends number,
	GenericLess extends number,
>(
	greater: GenericGreater,
	less: GenericLess,
): BetweenThanOrEqualConstraint<GenericGreater, GenericLess>;
```

## Paramètres

- `greater` : borne inférieure.
- `less` : borne supérieure.

## Valeur de retour

Retourne une `BetweenThanOrEqualConstraint` compatible avec les structures numériques. Lorsqu'elle est associée à une structure, `StructureValue` inclut la garantie correspondante dans le type des valeurs validées.

## Points d’attention

Les deux bornes sont incluses. Si la borne inférieure dépasse la borne supérieure, aucun nombre ne satisfait les deux comparaisons.

## Voir aussi

- [DDataStructure.number](/fr/v1/api/lang/dataStructure/number) : construire une structure numérique.
- [DDataStructure.betweenThan](/fr/v1/api/lang/dataStructure/betweenThan) : exclure les bornes.
