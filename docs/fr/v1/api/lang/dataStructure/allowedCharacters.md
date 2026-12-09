---
title: "DDataStructure.allowedCharacters - Référence API DataStructure"
description: "DDataStructure.allowedCharacters construit une contrainte pour des plages de caractères autorisés."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "stringLengthEqual"
  link: "/fr/v1/api/lang/dataStructure/stringLengthEqual"
next:
  text: "trimmed"
  link: "/fr/v1/api/lang/dataStructure/trimmed"
---

# allowedCharacters

`DDataStructure.allowedCharacters` construit une contrainte qui exige des plages de caractères autorisés. Associez-la à une structure de chaîne pour vérifier ses valeurs.

Chaque caractère doit appartenir à au moins une des plages indiquées. Les plages disponibles sont `"a-z"`, `"A-Z"` et `"0-9"`. La chaîne vide est acceptée.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/allowedCharacters/index.ts-->
```

## Syntaxe

```ts
export function allowedCharacters<
	GenericCharactersRange extends DString.CharactersRange,
>(
	charactersRange: DCommon.MaybeArray<GenericCharactersRange>,
): AllowedCharactersConstraint<GenericCharactersRange>;
```

## Paramètres

- `charactersRange` : une plage ou un tableau de plages autorisées.

## Valeur de retour

Retourne une `AllowedCharactersConstraint` compatible avec les structures de chaîne. Le type `StructureValue` inclut la garantie correspondante pour les valeurs validées.

## Exemples complémentaires

### Limiter la longueur et les caractères d’un identifiant

Les trois contraintes doivent toutes être satisfaites.

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/allowedCharacters/username.ts-->
```

## Voir aussi

- [DDataStructure.string](/fr/v1/api/lang/dataStructure/string) : construire une structure de chaîne.
- [DDataStructure.notEmpty](/fr/v1/api/lang/dataStructure/notEmpty) : appliquer une autre contrainte aux chaînes.
