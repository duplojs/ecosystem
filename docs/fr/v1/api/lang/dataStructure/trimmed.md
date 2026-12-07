---
title: "DDataStructure.trimmed | référence API DataStructure"
description: "DDataStructure.trimmed construit une contrainte pour une chaîne sans espaces périphériques."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "allowedCharacters"
  link: "/fr/v1/api/lang/dataStructure/allowedCharacters"
next:
  text: "startsWith"
  link: "/fr/v1/api/lang/dataStructure/startsWith"
---

# trimmed

`DDataStructure.trimmed` construit une contrainte qui exige une chaîne sans espaces périphériques. Associez-la à une structure de chaîne pour vérifier ses valeurs.

La chaîne doit être égale à son résultat après `trim()`. Les espaces internes restent autorisés. Cette contrainte vérifie la chaîne sans la modifier.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/trimmed.ts-->
```

## Syntaxe

```ts
export function trimmed(): TrimmedConstraint;
```

## Valeur de retour

Retourne une `TrimmedConstraint` compatible avec les structures de chaîne. Le type `StructureValue` inclut la garantie correspondante pour les valeurs validées.

## Voir aussi

- [DDataStructure.string](/fr/v1/api/lang/dataStructure/string) : construire une structure de chaîne.
- [DDataStructure.notEmpty](/fr/v1/api/lang/dataStructure/notEmpty) : appliquer une autre contrainte aux chaînes.
