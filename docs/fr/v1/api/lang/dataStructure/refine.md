---
title: "DDataStructure.refine - Référence API DataStructure"
description: "DDataStructure.refine crée une contrainte à partir d’une condition personnalisée."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "arrayLengthEqual"
  link: "/fr/v1/api/lang/dataStructure/arrayLengthEqual"
next:
  text: "createCodec"
  link: "/fr/v1/api/lang/dataStructure/createCodec"
---

# refine

`DDataStructure.refine` crée une contrainte à partir d’une condition personnalisée. Utilisez-la lorsque les contraintes existantes ne décrivent pas la règle souhaitée.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/refine.ts-->
```

## Syntaxe

```ts
export function refine<
	GenericInput extends unknown,
	GenericPredicate extends GenericInput = GenericInput,
>(
	refine: (
		| ((data: GenericInput) => data is GenericPredicate)
		| ((data: GenericInput) => boolean)
	),
): RefineConstraint<GenericInput, GenericPredicate>;
```

## Paramètres

- `refine` : fonction synchrone qui reçoit la valeur et retourne `true` si elle respecte la règle. Un prédicat de type peut aussi préciser le type validé.

## Valeur de retour

Retourne une contrainte compatible avec les structures dont la valeur est acceptée par la fonction. Une fonction booléenne seule ne crée pas de garantie de type supplémentaire. Un prédicat de type fournit l’affinement déclaré, dont la justesse relève du développeur.

La contrainte accepte `addMessage` pour associer un message à cette instance. Ce message peut ensuite être lu lors de l’interprétation des erreurs.

## Voir aussi

- [DDataStructure.createErrorInterpreter](/fr/v1/api/lang/dataStructure/createErrorInterpreter) : interpréter les erreurs de validation.
