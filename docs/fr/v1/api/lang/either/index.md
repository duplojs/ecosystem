---
title: "Either - Référence API de Lang"
description: "Construire, sélectionner et composer les résultats explicites de @duplojs/lang avec DEither."
outline: [2, 3]
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "Lang"
  link: "/fr/v1/api/lang/"
next:
  text: "right"
  link: "/fr/v1/api/lang/either/right"
---

# Either

`Either` représente les issues d’une opération. Chaque résultat possède un statut `Right` ou `Left`, une information qui identifie le cas et une valeur éventuellement égale à `undefined`. Le type de retour peut réunir plusieurs issues pour que l’appelant les distingue.

Un `Right` représente généralement une issue acceptée et un `Left` un refus ou une absence. Un `Result` permet de nommer un état sans décider s’il convient à l’appelant. Tous les `Result` sont des `Right`.

Les fonctions du domaine permettent de sélectionner et traiter les issues ou de composer des opérations en propageant les `Left`. Les fonctions d’extraction terminées par `OrThrow` lèvent une exception si l’issue attendue est absente.

## Comment faire les imports ?

Le sous-export donne accès aux fonctions du domaine et facilite le tree shaking. Le package principal expose aussi les namespaces `DEither` et `E`.

```ts
import * as DEither from "@duplojs/lang/either";
import { DEither } from "@duplojs/lang";
import { E } from "@duplojs/lang";
```

Ces imports sont des alternatives. Le nom du namespace importé peut être adapté dans chaque cas.

## Créer un résultat

### [right](/fr/v1/api/lang/either/right)

Crée un `Right` avec une information et une valeur facultative.

### [left](/fr/v1/api/lang/either/left)

Crée un `Left` avec une information et une valeur facultative.

### [result](/fr/v1/api/lang/either/result)

Crée un état contextualisé `Result`, sans décider s’il est favorable ou défavorable.

### [success](/fr/v1/api/lang/either/success)

Crée un `Right` portant l’information `success` et une valeur.

### [ok](/fr/v1/api/lang/either/ok)

Crée un `Right` de réussite sans valeur.

### [fail](/fr/v1/api/lang/either/fail)

Crée un `Left` d’échec sans valeur.

### [error](/fr/v1/api/lang/either/error)

Crée un `Left` portant l’information `error` et une valeur.

### [some](/fr/v1/api/lang/either/some)

Crée un `Right` représentant une valeur présente.

### [none](/fr/v1/api/lang/either/none)

Crée un `Left` représentant une absence.

## Adapter des valeurs et des exceptions

### [toMaybe](/fr/v1/api/lang/either/toMaybe)

Convertit une valeur ou une absence en `Maybe`, et conserve un `Either` existant.

### [safeCallback](/fr/v1/api/lang/either/safeCallback)

Convertit le retour ou l’exception d’une callback, y compris si elle retourne une promesse, en résultat explicite.

### [asyncSafeCallback](/fr/v1/api/lang/either/asyncSafeCallback)

Convertit le retour ou l’exception d’une callback ou d’une promesse en résultat asynchrone explicite.

## Identifier et sélectionner des issues

### [isRight](/fr/v1/api/lang/either/isRight)

Vérifie si une valeur est un `Right` et affine son type.

### [isLeft](/fr/v1/api/lang/either/isLeft)

Vérifie si une valeur est un `Left` et affine son type.

### [hasInformation](/fr/v1/api/lang/either/hasInformation)

Teste l’information portée par un résultat et affine son type.

### [isSelected](/fr/v1/api/lang/either/isSelected)

Teste une sélection d’informations et affine l’union des résultats.

### [forwardAssertsSelection](/fr/v1/api/lang/either/forwardAssertsSelection)

Transmet le résultat si son information est sélectionnée ou lève une exception.

## Traiter les issues

### [whenIsRight](/fr/v1/api/lang/either/whenIsRight)

Applique un traitement à la valeur d’un `Right` et transmet les autres entrées.

### [whenIsRightOtherwise](/fr/v1/api/lang/either/whenIsRightOtherwise)

Traite la valeur d’un `Right` ou transmet l’entrée entière à un traitement de repli.

### [whenIsLeft](/fr/v1/api/lang/either/whenIsLeft)

Applique un traitement à la valeur d’un `Left` et transmet les autres entrées.

### [whenIsLeftOtherwise](/fr/v1/api/lang/either/whenIsLeftOtherwise)

Traite la valeur d’un `Left` ou transmet l’entrée entière à un traitement de repli.

### [whenHasInformation](/fr/v1/api/lang/either/whenHasInformation)

Traite la valeur des résultats portant une information donnée et transmet les autres entrées.

### [whenHasInformationOtherwise](/fr/v1/api/lang/either/whenHasInformationOtherwise)

Traite la valeur des résultats ciblés par information ou transmet l’entrée entière à un repli.

### [whenIsSelected](/fr/v1/api/lang/either/whenIsSelected)

Traite la valeur des variantes retenues par une sélection et transmet les autres entrées.

### [whenIsSelectedOtherwise](/fr/v1/api/lang/either/whenIsSelectedOtherwise)

Traite la valeur des variantes sélectionnées ou transmet l’entrée entière à un repli.

### [matchInformation](/fr/v1/api/lang/either/matchInformation)

Choisit un traitement pour chaque information possible, de manière exhaustive.

### [matchInformationOtherwise](/fr/v1/api/lang/either/matchInformationOtherwise)

Choisit un traitement pour certaines informations et un repli pour les autres.

### [matchInformationCombination](/fr/v1/api/lang/either/matchInformationCombination)

Choisit un traitement exhaustif selon les combinaisons d’informations de plusieurs résultats.

### [matchInformationCombinationOtherwise](/fr/v1/api/lang/either/matchInformationCombinationOtherwise)

Traite certaines combinaisons de valeurs ou transmet les résultats entiers à un repli.

## Extraire une valeur

### [unwrapRight](/fr/v1/api/lang/either/unwrapRight)

Extrait la valeur d’un `Right` et transmet les autres entrées.

### [unwrapLeft](/fr/v1/api/lang/either/unwrapLeft)

Extrait la valeur d’un `Left` et transmet les autres entrées.

### [unwrapByInformation](/fr/v1/api/lang/either/unwrapByInformation)

Extrait la valeur des résultats portant une information donnée et transmet les autres entrées.

### [unwrapSelection](/fr/v1/api/lang/either/unwrapSelection)

Extrait la valeur des variantes retenues par une sélection et transmet les autres entrées.

### [unwrapOr](/fr/v1/api/lang/either/unwrapOr)

Extrait la valeur d’un `Right` ou retourne une valeur de remplacement.

### [unwrapOtherwise](/fr/v1/api/lang/either/unwrapOtherwise)

Extrait la valeur d’un `Right` ou calcule une valeur de remplacement.

### [unwrapRightOrThrow](/fr/v1/api/lang/either/unwrapRightOrThrow)

Extrait la valeur d’un `Right` ou lève une exception.

### [unwrapLeftOrThrow](/fr/v1/api/lang/either/unwrapLeftOrThrow)

Extrait la valeur d’un `Left` ou lève une exception.

### [unwrapByInformationOrThrow](/fr/v1/api/lang/either/unwrapByInformationOrThrow)

Extrait la valeur d’un résultat portant l’information attendue ou lève une exception.

### [unwrapSelectionOrThrow](/fr/v1/api/lang/either/unwrapSelectionOrThrow)

Extrait la valeur d’une variante sélectionnée ou lève une exception.

## Composer et regrouper des résultats

### [rightPipe](/fr/v1/api/lang/either/rightPipe)

Enchaîne des traitements sur les valeurs des `Right` et s’arrête au premier `Left`.

### [rightAsyncPipe](/fr/v1/api/lang/either/rightAsyncPipe)

Enchaîne des traitements synchrones ou asynchrones sur les valeurs des `Right` et s’arrête au premier `Left`.

### [group](/fr/v1/api/lang/either/group)

Regroupe les valeurs de résultats dans un `Success` ou retourne le premier `Left`.

### [asyncGroup](/fr/v1/api/lang/either/asyncGroup)

Regroupe séquentiellement des résultats synchrones ou asynchrones dans un `Success` ou retourne le premier `Left`.

## Adapter les issues

### [keepAsRightByInformation](/fr/v1/api/lang/either/keepAsRightByInformation)

Reclasse les informations retenues en `Right` et les autres en `Left`.

### [keepAsRightSelection](/fr/v1/api/lang/either/keepAsRightSelection)

Reclasse les variantes en `Right` ou `Left` selon une sélection exhaustive.

### [rewriteInformation](/fr/v1/api/lang/either/rewriteInformation)

Renomme des informations en conservant le statut et la valeur.

### [extractErrorInLeft](/fr/v1/api/lang/either/extractErrorInLeft)

Extrait les erreurs DuploJS choisies d’un `Left` en utilisant leur identifiant comme information.

### [expect](/fr/v1/api/lang/either/expect)

Retourne un `Either` sans modifier sa valeur ni son type.
