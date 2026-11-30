---
title: "Either — référence API Lang"
description: "Créer, identifier et composer les résultats explicites d’une opération avec DEither."
outline: 2
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "Lang"
  link: "/fr/v1/api/lang/"
next:
  text: "String"
  link: "/fr/v1/api/lang/string/"
---

# Either

Un `Either` rend explicites les issues possibles d’une opération. Il associe un statut, une information qui identifie le cas et, si nécessaire, une valeur. Un résultat `Right` représente une branche de réussite ; un `Left` permet notamment de représenter un échec ou une absence attendue.

Ces résultats peuvent être discriminés, transformés ou composés sans perdre l’information portée par leurs types. La [présentation conceptuelle d’Either dans AgentKit](https://github.com/duplojs/ecosystem/blob/main/packages/agents-kit/docs/concepts/01-fundamental/03-either/index.md) complète cette introduction.

## Importer le domaine

```ts
import * as DEither from "@duplojs/lang/either";
```

## Construire un résultat

### [right](/fr/v1/api/lang/either/right)

Crée un résultat `Right` avec une information et une valeur facultative.

### [left](/fr/v1/api/lang/either/left)

Crée un résultat `Left` avec une information et une valeur facultative.

### [success](/fr/v1/api/lang/either/success)

Crée un `Right` standardisé portant l’information `success`.

### [fail](/fr/v1/api/lang/either/fail)

Crée un `Left` standardisé représentant un échec sans valeur.

### [safeCallback](/fr/v1/api/lang/either/safeCallback)

Convertit la valeur retournée par une callback ou l’exception qu’elle lève en résultat explicite.

## Identifier et traiter les cas

### [hasInformation](/fr/v1/api/lang/either/hasInformation)

Teste l’information d’un résultat et affine son type pour la branche correspondante.

### [isLeft](/fr/v1/api/lang/either/isLeft)

Vérifie le statut `Left` d’une valeur et affine son type.

### [matchInformation](/fr/v1/api/lang/either/matchInformation)

Applique une fonction à chaque information possible. Le traitement exhaustif permet de prendre en compte les cas du contrat au même endroit.

## Composer et extraire

### [rightPipe](/fr/v1/api/lang/either/rightPipe)

Enchaîne des transformations sur la valeur d’un `Right`, en arrêtant la composition au premier `Left`.

### [unwrapOr](/fr/v1/api/lang/either/unwrapOr)

Extrait la valeur d’un `Right` ou fournit une valeur de remplacement pour les autres cas.
