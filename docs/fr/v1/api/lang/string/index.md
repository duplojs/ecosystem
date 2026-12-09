---
title: "String - Référence API de Lang"
description: "Lire, vérifier et transformer les chaînes de caractères de @duplojs/lang avec DString."
outline: [2, 3]
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "Lang"
  link: "/fr/v1/api/lang/"
next:
  text: "at"
  link: "/fr/v1/api/lang/string/at"
---

# String

`DString` propose des fonctions pour lire, rechercher, vérifier et transformer les chaînes de caractères. Certaines formes curifiées facilitent leur composition et le typage conserve des informations ou des contraintes lorsque possible.

## Comment faire les imports ?

Le sous-export donne accès aux fonctions du domaine et facilite le tree shaking. Le package principal expose aussi les namespaces `DString` et `S`.

```ts
import * as DString from "@duplojs/lang/string";
import { DString } from "@duplojs/lang";
import { S } from "@duplojs/lang";
```

Ces imports sont des alternatives. Le nom du namespace importé peut être adapté dans chaque cas.

## Lire les caractères et la longueur

### [at](/fr/v1/api/lang/string/at)

Lit à un index, éventuellement négatif, ou retourne `undefined` hors limites.

### [charAt](/fr/v1/api/lang/string/charAt)

Lit à un index entier positif ou nul, ou retourne une chaîne vide hors limites.

### [first](/fr/v1/api/lang/string/first)

Lit le premier caractère d’une chaîne.

### [last](/fr/v1/api/lang/string/last)

Lit le dernier caractère d’une chaîne.

### [length](/fr/v1/api/lang/string/length)

Retourne la longueur d’une chaîne en unités de code UTF-16.

## Rechercher une sous-chaîne ou un motif

### [includes](/fr/v1/api/lang/string/includes)

Vérifie si une chaîne contient une sous-chaîne.

### [startsWith](/fr/v1/api/lang/string/startsWith)

Vérifie si une chaîne commence par une sous-chaîne.

### [endsWith](/fr/v1/api/lang/string/endsWith)

Vérifie si une chaîne se termine par une sous-chaîne.

### [indexOf](/fr/v1/api/lang/string/indexOf)

Retourne la position de la première occurrence d’une sous-chaîne, ou `undefined`.

### [lastIndexOf](/fr/v1/api/lang/string/lastIndexOf)

Retourne la position de la dernière occurrence d’une sous-chaîne, ou `undefined`.

### [search](/fr/v1/api/lang/string/search)

Retourne la position d’un motif, ou `undefined` en son absence.

### [test](/fr/v1/api/lang/string/test)

Vérifie si une chaîne correspond à une expression régulière.

### [extract](/fr/v1/api/lang/string/extract)

Extrait une correspondance d’un motif avec ses groupes et sa position lorsque le motif n’est pas global.

### [extractAll](/fr/v1/api/lang/string/extractAll)

Produit les correspondances d’un motif global dans une génératrice.

## Vérifier la longueur et le contenu

### [isNotEmpty](/fr/v1/api/lang/string/isNotEmpty)

Vérifie qu’une chaîne contient au moins un caractère.

### [lengthEqual](/fr/v1/api/lang/string/lengthEqual)

Vérifie qu’une chaîne possède une longueur donnée.

### [minCharacters](/fr/v1/api/lang/string/minCharacters)

Vérifie la longueur minimale d’une chaîne.

### [maxCharacters](/fr/v1/api/lang/string/maxCharacters)

Vérifie la longueur maximale d’une chaîne.

### [isComposedOf](/fr/v1/api/lang/string/isComposedOf)

Vérifie que les caractères appartiennent aux plages autorisées.

### [isTrimmed](/fr/v1/api/lang/string/isTrimmed)

Vérifie l’absence d’espaces superflus aux extrémités.

### [isIn](/fr/v1/api/lang/string/isIn)

Vérifie qu’une chaîne appartient à une collection de valeurs autorisées.

### [isKeyof](/fr/v1/api/lang/string/isKeyof)

Vérifie qu’une chaîne est une clé d’un objet.

### [isNumber](/fr/v1/api/lang/string/isNumber)

Vérifie qu’une chaîne représente un nombre.

### [isEmail](/fr/v1/api/lang/string/isEmail)

Vérifie le format d’une adresse e-mail.

### [isUrl](/fr/v1/api/lang/string/isUrl)

Vérifie qu’une chaîne est une URL valide.

### [isUuid](/fr/v1/api/lang/string/isUuid)

Vérifie le format UUID pris en charge.

## Découper et extraire des portions

### [slice](/fr/v1/api/lang/string/slice)

Extrait une portion entre deux index, éventuellement comptés depuis la fin.

### [substring](/fr/v1/api/lang/string/substring)

Extrait une portion entre deux index ou jusqu’à la fin, en échangeant les bornes inversées.

### [split](/fr/v1/api/lang/string/split)

Découpe une chaîne selon un séparateur et retourne au moins une portion.

### [shift](/fr/v1/api/lang/string/shift)

Retire le premier caractère d’une chaîne.

### [pop](/fr/v1/api/lang/string/pop)

Retire le dernier caractère d’une chaîne.

## Assembler et compléter des chaînes

### [concat](/fr/v1/api/lang/string/concat)

Ajoute une ou plusieurs chaînes à la fin d’une chaîne.

### [prepend](/fr/v1/api/lang/string/prepend)

Ajoute une ou plusieurs chaînes au début d’une chaîne.

### [join](/fr/v1/api/lang/string/join)

Réunit une collection de chaînes avec un séparateur.

### [repeat](/fr/v1/api/lang/string/repeat)

Répète une chaîne un nombre donné de fois.

### [padStart](/fr/v1/api/lang/string/padStart)

Complète une chaîne au début jusqu’à une longueur cible.

### [padEnd](/fr/v1/api/lang/string/padEnd)

Complète une chaîne à la fin jusqu’à une longueur cible.

## Remplacer et normaliser le texte

### [replace](/fr/v1/api/lang/string/replace)

Remplace la première correspondance d’un motif, ou toutes celles d’une expression régulière globale.

### [replaceAll](/fr/v1/api/lang/string/replaceAll)

Remplace toutes les occurrences d’un motif par du texte ou une fonction.

### [trim](/fr/v1/api/lang/string/trim)

Supprime les espaces au début et à la fin d’une chaîne.

### [trimStart](/fr/v1/api/lang/string/trimStart)

Supprime les espaces au début d’une chaîne.

### [trimEnd](/fr/v1/api/lang/string/trimEnd)

Supprime les espaces à la fin d’une chaîne.

### [normalize](/fr/v1/api/lang/string/normalize)

Normalise une chaîne selon une forme Unicode.

## Modifier la casse

### [toLowerCase](/fr/v1/api/lang/string/toLowerCase)

Convertit toute la chaîne en minuscules.

### [toUpperCase](/fr/v1/api/lang/string/toUpperCase)

Convertit toute la chaîne en majuscules.

### [capitalize](/fr/v1/api/lang/string/capitalize)

Met en majuscule le premier caractère d’une chaîne.

### [uncapitalize](/fr/v1/api/lang/string/uncapitalize)

Met en minuscule le premier caractère d’une chaîne.

## Convertir des valeurs en texte

### [to](/fr/v1/api/lang/string/to)

Convertit une valeur en chaîne en conservant les littéraux connus lorsque possible.

### [stringify](/fr/v1/api/lang/string/stringify)

Produit une représentation textuelle en privilégiant JSON, avec un repli vers une conversion en chaîne.

## Trier et comparer des chaînes

### [sort](/fr/v1/api/lang/string/sort)

Trie une copie d’un tableau de chaînes selon l’ordre lexicographique JavaScript.

### [sortCompare](/fr/v1/api/lang/string/sortCompare)

Compare deux chaînes avec une collation anglaise et numérique.
