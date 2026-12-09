---
title: "Generator - Référence API de Lang"
description: "Produire et traiter progressivement des séquences avec DGenerator."
outline: [2, 3]
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "Lang"
  link: "/fr/v1/api/lang/"
next:
  text: "loop"
  link: "/fr/v1/api/lang/generator/loop"
---

# Generator

`DGenerator` permet de produire et de traiter des séquences de valeurs synchrones ou asynchrones. Il est utile pour parcourir un itérable sans construire d’abord un tableau complet, traiter des valeurs au fur et à mesure de leur arrivée ou créer une séquence dont la fin dépend d’une condition.

## Comment faire les imports ?

Le sous-export donne accès au domaine. Le package principal expose également le namespace `DGenerator`.

```ts
import * as DGenerator from "@duplojs/lang/generator";
import { DGenerator } from "@duplojs/lang";
import { G } from "@duplojs/lang";
```

Ces imports sont des alternatives.

## Produire une séquence

### [loop](/fr/v1/api/lang/generator/loop)

Produit une séquence synchrone en répétant une opération jusqu’à son arrêt.

### [asyncLoop](/fr/v1/api/lang/generator/asyncLoop)

Produit une séquence asynchrone en répétant une opération jusqu’à son arrêt.

### [loopAccumulator](/fr/v1/api/lang/generator/loopAccumulator)

Produit une séquence synchrone en conservant un accumulateur entre les tours.

### [asyncLoopAccumulator](/fr/v1/api/lang/generator/asyncLoopAccumulator)

Produit une séquence asynchrone en conservant un accumulateur entre les tours.

### [createExternalAsyncGenerator](/fr/v1/api/lang/generator/createExternalAsyncGenerator)

Crée un générateur asynchrone qui attend une valeur ou une fin déclenchée de l’extérieur.

## Transformer et sélectionner les valeurs

### [map](/fr/v1/api/lang/generator/map)

Transforme chaque valeur d’un itérable dans un générateur synchrone.

### [asyncMap](/fr/v1/api/lang/generator/asyncMap)

Transforme chaque valeur dans un générateur asynchrone, avec une fonction synchrone ou asynchrone.

### [filter](/fr/v1/api/lang/generator/filter)

Conserve les valeurs d’un itérable qui satisfont un prédicat.

### [asyncFilter](/fr/v1/api/lang/generator/asyncFilter)

Conserve les valeurs qui satisfont un prédicat dans un générateur asynchrone.

## Assembler et découper les séquences

### [concat](/fr/v1/api/lang/generator/concat)

Enchaîne plusieurs itérables dans un générateur synchrone.

### [asyncConcat](/fr/v1/api/lang/generator/asyncConcat)

Enchaîne des itérables synchrones ou asynchrones dans un générateur asynchrone.

### [flat](/fr/v1/api/lang/generator/flat)

Aplatit les itérables imbriqués jusqu’à une profondeur donnée.

### [asyncFlat](/fr/v1/api/lang/generator/asyncFlat)

Aplatit les itérables imbriqués dans un générateur asynchrone jusqu’à une profondeur donnée.

### [chunk](/fr/v1/api/lang/generator/chunk)

Découpe un itérable en groupes successifs de taille bornée.

### [asyncChunk](/fr/v1/api/lang/generator/asyncChunk)

Découpe un itérable en groupes successifs de taille bornée dans un générateur asynchrone.

## Regrouper les valeurs par nom

### [group](/fr/v1/api/lang/generator/group)

Répartit les valeurs d’un itérable dans des groupes nommés.

### [asyncGroup](/fr/v1/api/lang/generator/asyncGroup)

Regroupe les valeurs d’un itérable synchrone ou asynchrone avec une fonction éventuellement asynchrone.

## Réduire et consommer une séquence

### [reduce](/fr/v1/api/lang/generator/reduce)

Parcourt un itérable avec un accumulateur et permet un arrêt anticipé.

### [asyncReduce](/fr/v1/api/lang/generator/asyncReduce)

Réduit un itérable synchrone ou asynchrone avec un accumulateur et permet un arrêt anticipé.

### [execute](/fr/v1/api/lang/generator/execute)

Consomme un itérable jusqu’à sa fin sans conserver ses valeurs.
