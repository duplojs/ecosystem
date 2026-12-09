---
title: "Common - Référence API de Lang"
description: "Composer des traitements et manipuler des valeurs avec les utilitaires Common de @duplojs/lang."
outline: [2, 3]
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "Lang"
  link: "/fr/v1/api/lang/"
next:
  text: "pipe"
  link: "/fr/v1/api/lang/common/pipe"
---

# Common

`DCommon` rassemble les utilitaires généraux partagés par les domaines de Lang. Il permet notamment de composer des traitements synchrones ou asynchrones, de vérifier des valeurs, de contrôler des répétitions et de manipuler des contraintes de type.

## Comment faire les imports ?

Le sous-export donne accès aux fonctions du domaine et facilite le tree shaking. Le package principal expose aussi le namespace `DCommon` et les fonctions Common directement.

```ts
import * as DCommon from "@duplojs/lang/common";
import { DCommon } from "@duplojs/lang";
import { pipe } from "@duplojs/lang";
```

Ces imports sont des alternatives. Le nom du namespace importé peut être adapté.

## Composer des transformations

### [pipe](/fr/v1/api/lang/common/pipe)

Applique une suite de transformations à une valeur.

### [asyncPipe](/fr/v1/api/lang/common/asyncPipe)

Enchaîne des transformations synchrones ou asynchrones en attendant chaque résultat.

### [innerPipe](/fr/v1/api/lang/common/innerPipe)

Compose des transformations dans une fonction réutilisable.

### [asyncInnerPipe](/fr/v1/api/lang/common/asyncInnerPipe)

Compose des transformations synchrones ou asynchrones dans une fonction réutilisable.

### [preparePipe](/fr/v1/api/lang/common/preparePipe)

Prépare une fabrique de compositions partageant une contrainte de type en entrée.

### [prepareAsyncPipe](/fr/v1/api/lang/common/prepareAsyncPipe)

Prépare une fabrique de compositions asynchrones partageant une contrainte de type en entrée.

### [pipeCall](/fr/v1/api/lang/common/pipeCall)

Adapte une fonction non générique pour faciliter son inférence dans un pipe.

### [forward](/fr/v1/api/lang/common/forward)

Retourne une valeur inchangée pour la transmettre explicitement.

### [justReturn](/fr/v1/api/lang/common/justReturn)

Crée une fonction qui retourne une valeur prédéfinie.

### [justExec](/fr/v1/api/lang/common/justExec)

Exécute immédiatement une fonction et retourne son résultat.

### [tap](/fr/v1/api/lang/common/tap)

Exécute un traitement secondaire synchrone ou asynchrone et conserve la valeur reçue.

### [print](/fr/v1/api/lang/common/print)

Affiche une valeur avec des options de sortie et la retourne inchangée.

### [forwardLog](/fr/v1/api/lang/common/forwardLog)

Affiche une valeur et la retourne inchangée.

## Tester et combiner des prédicats

### [equal](/fr/v1/api/lang/common/equal)

Teste l’égalité avec une valeur ou une liste de valeurs.

### [isType](/fr/v1/api/lang/common/isType)

Teste le type JavaScript d’une valeur et affine son type.

### [instanceOf](/fr/v1/api/lang/common/instanceOf)

Teste si une valeur est une instance d’un constructeur et affine son type.

### [truthy](/fr/v1/api/lang/common/truthy)

Identifie les valeurs truthy et affine leur type.

### [falsy](/fr/v1/api/lang/common/falsy)

Identifie les valeurs falsy et affine leur type.

### [and](/fr/v1/api/lang/common/and)

Combine des prédicats qui doivent tous accepter la valeur.

### [or](/fr/v1/api/lang/common/or)

Combine des prédicats dont au moins un doit accepter la valeur.

### [toCurriedPredicate](/fr/v1/api/lang/common/toCurriedPredicate)

Adapte un prédicat non générique à une API attendant un prédicat curifié.

### [asserts](/fr/v1/api/lang/common/asserts)

Affirme le type d’une valeur avec un prédicat et lève une erreur si le test échoue.

### [forwardAsserts](/fr/v1/api/lang/common/forwardAsserts)

Vérifie une valeur avec un prédicat, puis la retourne ou lève une erreur.

## Appliquer des transformations conditionnelles

### [when](/fr/v1/api/lang/common/when)

Transforme une valeur si un prédicat est satisfait.

### [whenNot](/fr/v1/api/lang/common/whenNot)

Transforme une valeur si un prédicat n’est pas satisfait.

### [whenElse](/fr/v1/api/lang/common/whenElse)

Choisit une transformation selon le résultat d’un prédicat.

## Répéter un traitement

### [loop](/fr/v1/api/lang/common/loop)

Répète une fonction synchrone jusqu’à son signal de sortie.

### [loopAccumulator](/fr/v1/api/lang/common/loopAccumulator)

Répète une fonction synchrone en transmettant un accumulateur entre les tours.

### [asyncLoop](/fr/v1/api/lang/common/asyncLoop)

Répète une fonction asynchrone jusqu’à son signal de sortie.

### [asyncLoopAccumulator](/fr/v1/api/lang/common/asyncLoopAccumulator)

Répète une fonction asynchrone en transmettant un accumulateur entre les tours.

### [loopAccumulatorFrom](/fr/v1/api/lang/common/loopAccumulatorFrom)

Fixe le type de la valeur initiale d’un accumulateur de boucle.

## Gérer les promesses et les nouvelles tentatives

### [callThen](/fr/v1/api/lang/common/callThen)

Applique une fonction à une valeur immédiate ou promise, avec capture optionnelle des erreurs.

### [promiseAll](/fr/v1/api/lang/common/promiseAll)

Attend un tuple ou un itérable de promesses en conservant la forme du tuple.

### [promiseObject](/fr/v1/api/lang/common/promiseObject)

Attend les propriétés promises d’un objet et retourne leurs valeurs résolues.

### [createExternalPromise](/fr/v1/api/lang/common/createExternalPromise)

Crée une promesse dont la résolution et le rejet sont contrôlés séparément.

### [timeout](/fr/v1/api/lang/common/timeout)

Retourne une promesse résolue après un délai.

### [useAsyncRetry](/fr/v1/api/lang/common/useAsyncRetry)

Réessaie une opération asynchrone selon son résultat et une limite d’essais.

### [createAsyncRetry](/fr/v1/api/lang/common/createAsyncRetry)

Crée une fonction asynchrone dotée d’une stratégie de nouvelles tentatives.

## Calculer une valeur à la demande

### [memo](/fr/v1/api/lang/common/memo)

Calcule une valeur au premier accès et la mémorise.

### [memoObject](/fr/v1/api/lang/common/memoObject)

Expose un objet calculé à la demande et mémorisé.

### [memoPromise](/fr/v1/api/lang/common/memoPromise)

Mémorise le résultat d’un calcul synchrone ou asynchrone.

## Manipuler les contraintes de type

### [cast](/fr/v1/api/lang/common/cast)

Établit une contrainte à partir d’une compatibilité vérifiée statiquement, sans validation à l’exécution.

### [infer](/fr/v1/api/lang/common/infer)

Infère une contrainte à partir d’un littéral en conservant son type.

### [createConstraintFactory](/fr/v1/api/lang/common/createConstraintFactory)

Crée une fonction qui applique un type contraint lorsque l’entrée le prouve statiquement.

### [removeConstraint](/fr/v1/api/lang/common/removeConstraint)

Retire les contraintes DuploJS du type d’une valeur.

### [shameOnYou](/fr/v1/api/lang/common/shameOnYou)

Contourne explicitement une contrainte de type sans vérifier la valeur.

## Copier et transformer les valeurs

### [simpleClone](/fr/v1/api/lang/common/simpleClone)

Copie récursivement les objets simples et les tableaux en conservant les autres instances.

### [clone](/fr/v1/api/lang/common/clone)

Copie récursivement les tableaux et les propriétés énumérables des objets.

### [transformer](/fr/v1/api/lang/common/transformer)

Applique récursivement une méthode sans argument aux valeurs imbriquées.

### [createTransformer](/fr/v1/api/lang/common/createTransformer)

Crée une transformation récursive associée à un nom de méthode.

### [toNative](/fr/v1/api/lang/common/toNative)

Transforme récursivement les valeurs qui exposent une méthode `toNative`.

### [toJSON](/fr/v1/api/lang/common/toJSON)

Transforme récursivement les valeurs qui exposent une méthode `toJSON`.

## Construire des objets et adapter des méthodes

### [createEnum](/fr/v1/api/lang/common/createEnum)

Crée une énumération littérale avec ses valeurs, un tuple et un prédicat d’appartenance.

### [createBuilder](/fr/v1/api/lang/common/createBuilder)

Configure des handlers réutilisables pour construire un objet par étapes.

### [createFormData](/fr/v1/api/lang/common/createFormData)

Construit une `FormData` à partir d’un objet en conservant les valeurs d’entrée typées.

### [detachObjectMethod](/fr/v1/api/lang/common/detachObjectMethod)

Détache une méthode tout en conservant son objet comme contexte.

## Manipuler des formats textuels

### [createInterpolation](/fr/v1/api/lang/common/createInterpolation)

Prépare le remplacement des identifiants entre accolades dans un modèle.

### [escapeRegExp](/fr/v1/api/lang/common/escapeRegExp)

Échappe les caractères spéciaux d’une chaîne pour une expression régulière.

### [toRegExp](/fr/v1/api/lang/common/toRegExp)

Convertit une chaîne ou un tuple de chaînes en expression régulière, ou conserve une `RegExp`.

### [stringToBytes](/fr/v1/api/lang/common/stringToBytes)

Convertit une quantité avec unité ou une valeur numérique en octets.

### [stringToMillisecond](/fr/v1/api/lang/common/stringToMillisecond)

Convertit et additionne des durées avec unité ou exprimées en millisecondes.
