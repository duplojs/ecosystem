---
title: "Pattern - Référence API de Lang"
description: "Discriminer et traiter des valeurs avec DPattern."
outline: [2, 3]
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "Lang"
  link: "/fr/v1/api/lang/"
next:
  text: "match"
  link: "/fr/v1/api/lang/pattern/match"
---

# Pattern

Le pattern matching choisit un traitement selon la valeur, la forme ou le contenu d’une donnée. Il permet notamment de distinguer des structures complexes ou imbriquées qui ne possèdent pas de discriminant directement exploitable, comme certaines données externes.

`DPattern` affine le type transmis à chaque traitement selon le motif ou le prédicat utilisé. Il permet aussi de vérifier à la compilation que tous les cas sont couverts ou de prévoir un traitement de repli. Un prédicat qui retourne seulement un booléen ne permet pas nécessairement d’éliminer des cas dans le type restant.

Les traitements peuvent être composés dans un `pipe` ou enchaînés avec le builder retourné par `match`. Dans un `pipe`, les branches déjà traitées sont enveloppées dans un `PatternResult` et les étapes suivantes les transmettent sans les traiter à nouveau. `exhaustive` ou `otherwise` termine le traitement et extrait le résultat. Le domaine fournit aussi des outils pour combiner et vérifier des motifs ainsi que des fonctions spécialisées pour discriminer des structures et des valeurs courantes.

## Comment faire les imports ?

Le sous-export donne accès aux fonctions du domaine et facilite le tree shaking. Le package principal expose aussi les namespaces `DPattern` et `P`.

```ts
import * as DPattern from "@duplojs/lang/pattern";
import { DPattern } from "@duplojs/lang";
import { P } from "@duplojs/lang";
```

Ces imports sont des alternatives. Le nom du namespace importé peut être adapté dans chaque cas.

## Sélectionner des cas

### [match](/fr/v1/api/lang/pattern/match)

Traite les valeurs correspondant à un motif ou crée un builder pour enchaîner des branches par motif ou par prédicat.

### [when](/fr/v1/api/lang/pattern/when)

Traite les valeurs acceptées par un prédicat et transmet les autres aux étapes suivantes.

### [whenNot](/fr/v1/api/lang/pattern/whenNot)

Traite les valeurs refusées par un prédicat et transmet les valeurs acceptées aux étapes suivantes.

## Construire et vérifier des motifs

### [isMatch](/fr/v1/api/lang/pattern/isMatch)

Vérifie si une valeur correspond à un motif et affine son type dans la branche correspondante.

### [union](/fr/v1/api/lang/pattern/union)

Combine plusieurs motifs en un motif qui correspond si l’un d’eux correspond.

## Terminer un traitement

### [exhaustive](/fr/v1/api/lang/pattern/exhaustive)

Extrait les résultats lorsque tous les cas ont été traités, avec une vérification d’exhaustivité par TypeScript.

### [otherwise](/fr/v1/api/lang/pattern/otherwise)

Extrait un résultat déjà traité ou applique un traitement de repli à la valeur restante.

## Discriminer des valeurs littérales

### [matchWithString](/fr/v1/api/lang/pattern/matchWithString)

Associe chaque chaîne littérale possible à un traitement spécialisé et exige la couverture de toutes les valeurs.

### [matchWithStringOtherwise](/fr/v1/api/lang/pattern/matchWithStringOtherwise)

Traite certaines chaînes littérales et transmet les valeurs restantes à un traitement de repli.

### [matchWithNumber](/fr/v1/api/lang/pattern/matchWithNumber)

Associe chaque nombre littéral possible à un traitement spécialisé et exige la couverture de toutes les valeurs.

### [matchWithNumberOtherwise](/fr/v1/api/lang/pattern/matchWithNumberOtherwise)

Traite certains nombres littéraux et transmet les valeurs restantes à un traitement de repli.

## Discriminer des structures identifiées

### [matchWithTaggedObject](/fr/v1/api/lang/pattern/matchWithTaggedObject)

Choisit un traitement pour chaque valeur de tag d’une union d’objets marqués.

### [matchWithTaggedObjectOtherwise](/fr/v1/api/lang/pattern/matchWithTaggedObjectOtherwise)

Traite certains tags et transmet les variantes restantes à un traitement de repli.

### [matchWithEntity](/fr/v1/api/lang/pattern/matchWithEntity)

Choisit un traitement pour chaque nom d’une union d’entités DuploJS.

### [matchWithEntityOtherwise](/fr/v1/api/lang/pattern/matchWithEntityOtherwise)

Traite certaines entités par leur nom et transmet les entités restantes à un traitement de repli.

### [matchWithFact](/fr/v1/api/lang/pattern/matchWithFact)

Choisit un traitement pour chaque nom de fact et lui transmet le fact et son payload typé.

### [matchWithFactOtherwise](/fr/v1/api/lang/pattern/matchWithFactOtherwise)

Traite certains facts par leur nom et transmet les facts restants à un traitement de repli.

### [matchWithError](/fr/v1/api/lang/pattern/matchWithError)

Choisit un traitement pour chaque identifiant d’une union d’erreurs DuploJS.

### [matchWithErrorOtherwise](/fr/v1/api/lang/pattern/matchWithErrorOtherwise)

Traite certaines erreurs DuploJS par leur identifiant et transmet les erreurs restantes à un traitement de repli.
