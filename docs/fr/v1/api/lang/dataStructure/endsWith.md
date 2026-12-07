---
title: "DDataStructure.endsWith | référence API DataStructure"
description: "DDataStructure.endsWith construit une contrainte pour un suffixe donné."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "startsWith"
  link: "/fr/v1/api/lang/dataStructure/startsWith"
next:
  text: "include"
  link: "/fr/v1/api/lang/dataStructure/include"
---

# endsWith

`DDataStructure.endsWith` construit une contrainte qui exige un suffixe donné. Associez-la à une structure de chaîne pour vérifier ses valeurs.

La comparaison tient compte de la casse. Une chaîne de recherche vide est toujours présente à la fin.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/endsWith.ts-->
```

## Syntaxe

```ts
export function endsWith<
	GenericSearchString extends string,
>(
	searchString: GenericSearchString,
): EndsWithConstraint<GenericSearchString>;
```

## Paramètres

- `searchString` : suffixe attendu.

## Valeur de retour

Retourne une `EndsWithConstraint` compatible avec les structures de chaîne. Le type `StructureValue` reflète le texte recherché dans un type littéral modèle lorsque celui-ci est connu.

## Voir aussi

- [DDataStructure.string](/fr/v1/api/lang/dataStructure/string) : construire une structure de chaîne.
- [DDataStructure.startsWith](/fr/v1/api/lang/dataStructure/startsWith) : appliquer une autre contrainte aux chaînes.
