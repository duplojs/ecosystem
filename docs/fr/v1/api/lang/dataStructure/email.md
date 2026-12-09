---
title: "DDataStructure.email - Référence API DataStructure"
description: "DDataStructure.email construit une contrainte pour une adresse e-mail au format reconnu."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "numberInString"
  link: "/fr/v1/api/lang/dataStructure/numberInString"
next:
  text: "url"
  link: "/fr/v1/api/lang/dataStructure/url"
---

# email

`DDataStructure.email` construit une contrainte qui exige une adresse e-mail au format reconnu. Associez-la à une structure de chaîne pour vérifier ses valeurs.

La partie locale contient des lettres ASCII, chiffres, `_`, `+`, `-`, apostrophes ou points, sans point initial, final ou consécutif. Le domaine comporte des labels séparés par des points, débutant par une lettre ASCII ou un chiffre et contenant aussi éventuellement des tirets. Le dernier label comporte au moins deux lettres ASCII. Cette vérification ne confirme pas l’existence de la boîte.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/email.ts-->
```

## Syntaxe

```ts
export function email(): EmailConstraint;
```

## Valeur de retour

Retourne une `EmailConstraint` compatible avec les structures de chaîne. Le type `StructureValue` inclut la garantie correspondante pour les valeurs validées.

## Voir aussi

- [DDataStructure.string](/fr/v1/api/lang/dataStructure/string) : construire une structure de chaîne.
- [DDataStructure.url](/fr/v1/api/lang/dataStructure/url) : appliquer une autre contrainte aux chaînes.
