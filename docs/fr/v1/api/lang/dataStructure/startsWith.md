---
title: "DDataStructure.startsWith - Référence API DataStructure"
description: "DDataStructure.startsWith construit une contrainte pour un préfixe donné."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "trimmed"
  link: "/fr/v1/api/lang/dataStructure/trimmed"
next:
  text: "endsWith"
  link: "/fr/v1/api/lang/dataStructure/endsWith"
---

# startsWith

`DDataStructure.startsWith` construit une contrainte qui exige un préfixe donné. Associez-la à une structure de chaîne pour vérifier ses valeurs.

La comparaison tient compte de la casse. Une chaîne de recherche vide est toujours présente au début.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/startsWith.ts-->
```

## Syntaxe

```ts
export function startsWith<
	GenericSearchString extends string,
>(
	searchString: GenericSearchString,
): StartsWithConstraint<GenericSearchString>;
```

## Paramètres

- `searchString` : préfixe attendu.

## Valeur de retour

Retourne une `StartsWithConstraint` compatible avec les structures de chaîne. Le type `StructureValue` reflète le texte recherché dans un type littéral modèle lorsque celui-ci est connu.

## Voir aussi

- [DDataStructure.string](/fr/v1/api/lang/dataStructure/string) : construire une structure de chaîne.
- [DDataStructure.endsWith](/fr/v1/api/lang/dataStructure/endsWith) : appliquer une autre contrainte aux chaînes.
