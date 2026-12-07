---
title: "DDataStructure.betweenThan | référence API DataStructure"
description: "DDataStructure.betweenThan construit une contrainte pour un nombre strictement compris entre deux bornes."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "lessThanOrEqual"
  link: "/fr/v1/api/lang/dataStructure/lessThanOrEqual"
next:
  text: "betweenThanOrEqual"
  link: "/fr/v1/api/lang/dataStructure/betweenThanOrEqual"
---

# betweenThan

`DDataStructure.betweenThan` construit une contrainte qui exige un nombre strictement compris entre deux bornes. Associez-la à une structure numérique pour appliquer cette vérification aux valeurs.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/betweenThan.ts-->
```

## Syntaxe

```ts
export function betweenThan<
	GenericGreater extends number,
	GenericLess extends number,
>(
	greater: GenericGreater,
	less: GenericLess,
): BetweenThanConstraint<GenericGreater, GenericLess>;
```

## Paramètres

- `greater` : borne inférieure.
- `less` : borne supérieure.

## Valeur de retour

Retourne une `BetweenThanConstraint` compatible avec les structures numériques. Lorsqu'elle est associée à une structure, `StructureValue` inclut la garantie correspondante dans le type des valeurs validées.

## Points d’attention

Les deux bornes sont exclues. Si la borne inférieure est supérieure ou égale à la borne supérieure, aucun nombre ne satisfait les deux comparaisons.

## Voir aussi

- [DDataStructure.number](/fr/v1/api/lang/dataStructure/number) : construire une structure numérique.
- [DDataStructure.betweenThanOrEqual](/fr/v1/api/lang/dataStructure/betweenThanOrEqual) : inclure les bornes.
