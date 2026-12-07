---
title: "DDataStructure.include | référence API DataStructure"
description: "DDataStructure.include construit une contrainte pour une sous-chaîne donnée."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "endsWith"
  link: "/fr/v1/api/lang/dataStructure/endsWith"
next:
  text: "regex"
  link: "/fr/v1/api/lang/dataStructure/regex"
---

# include

`DDataStructure.include` construit une contrainte qui exige une sous-chaîne donnée. Associez-la à une structure de chaîne pour vérifier ses valeurs.

La comparaison tient compte de la casse. Une chaîne de recherche vide est toujours présente.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/include.ts-->
```

## Syntaxe

```ts
export function include<
	GenericSearchString extends string,
>(
	searchString: GenericSearchString,
): IncludeConstraint<GenericSearchString>;
```

## Paramètres

- `searchString` : sous-chaîne attendue.

## Valeur de retour

Retourne une `IncludeConstraint` compatible avec les structures de chaîne. Le type `StructureValue` reflète le texte recherché dans un type littéral modèle lorsque celui-ci est connu.

## Voir aussi

- [DDataStructure.string](/fr/v1/api/lang/dataStructure/string) : construire une structure de chaîne.
- [DDataStructure.startsWith](/fr/v1/api/lang/dataStructure/startsWith) : appliquer une autre contrainte aux chaînes.
