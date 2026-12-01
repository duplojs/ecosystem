---
title: "String — référence API Lang"
description: "Référence de DString pour transformer, rechercher, extraire et vérifier des chaînes de caractères."
outline: [2, 3]
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "Lang"
  link: "/fr/v1/api/lang/"
next:
  text: "split"
  link: "/fr/v1/api/lang/string/split"
---

# String

Le domaine `DString` propose des fonctions pour manipuler et vérifier les chaînes de caractères. Plusieurs opérations peuvent être composées dans un pipe et conserver des informations utiles au typage.

## Transformation

### [capitalize](/fr/v1/api/lang/string/capitalize)

Met en majuscule le premier caractère d’une chaîne.

### [replace](/fr/v1/api/lang/string/replace)

Remplace la première occurrence d’un motif par une chaîne ou une fonction de remplacement.

### [trim](/fr/v1/api/lang/string/trim)

Supprime les espaces au début et à la fin d’une chaîne.

## Recherche et vérification

### [includes](/fr/v1/api/lang/string/includes)

Teste si une chaîne contient une sous-chaîne.

### [startsWith](/fr/v1/api/lang/string/startsWith)

Teste si une chaîne commence par une sous-chaîne.

## Extraction et découpage

### [slice](/fr/v1/api/lang/string/slice)

Extrait une portion d’une chaîne entre deux index.

### [extract](/fr/v1/api/lang/string/extract)

Extrait la première occurrence d’un motif avec ses groupes et sa position.

### [split](/fr/v1/api/lang/string/split)

Découpe une chaîne avec un séparateur texte ou une expression régulière, et peut limiter le nombre de morceaux retournés.
