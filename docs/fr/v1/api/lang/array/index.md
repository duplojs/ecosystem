---
title: "Array - Référence API de Lang"
description: "Lire, vérifier et transformer les tableaux de @duplojs/lang avec DArray."
outline: [2, 3]
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "Lang"
  link: "/fr/v1/api/lang/"
next:
  text: "filter"
  link: "/fr/v1/api/lang/array/filter"
---

# Array

`DArray` propose des fonctions pour lire, rechercher, vérifier et transformer les tableaux. Les transformations évitent de modifier le tableau d’origine et prennent en compte les contraintes de longueur lorsque leur typage le permet.

## Comment faire les imports ?

Le sous-export donne accès aux fonctions du domaine et facilite le tree shaking. Le package principal expose aussi les namespaces `DArray` et `A`.

```ts
import * as DArray from "@duplojs/lang/array";
import { DArray } from "@duplojs/lang";
import { A } from "@duplojs/lang";
```

Ces imports sont des alternatives. Le nom du namespace importé peut être adapté dans chaque cas.

## Sélectionner et transformer les éléments

### [filter](/fr/v1/api/lang/array/filter)

Conserve les éléments qui satisfont un prédicat.

### [select](/fr/v1/api/lang/array/select)

Sélectionne et transforme certains éléments en ignorant les autres.

### [map](/fr/v1/api/lang/array/map)

Transforme chaque élément du tableau.

### [flatMap](/fr/v1/api/lang/array/flatMap)

Transforme chaque élément puis aplatit les tableaux produits sur un niveau.

### [flat](/fr/v1/api/lang/array/flat)

Aplatit les tableaux imbriqués selon une profondeur donnée.

### [slice](/fr/v1/api/lang/array/slice)

Extrait une portion du tableau.

### [chunk](/fr/v1/api/lang/array/chunk)

Découpe le tableau en sous-tableaux de taille limitée.

## Rechercher des éléments et des index

### [find](/fr/v1/api/lang/array/find)

Retourne le premier élément qui satisfait un prédicat, ou `undefined`.

### [findLast](/fr/v1/api/lang/array/findLast)

Retourne le dernier élément qui satisfait un prédicat, ou `undefined`.

### [findIndex](/fr/v1/api/lang/array/findIndex)

Retourne l’index du premier élément qui satisfait un prédicat, ou `undefined`.

### [findLastIndex](/fr/v1/api/lang/array/findLastIndex)

Retourne l’index du dernier élément qui satisfait un prédicat, ou `undefined`.

### [indexOf](/fr/v1/api/lang/array/indexOf)

Retourne l’index de la première occurrence d’une valeur, ou `undefined`.

### [lastIndexOf](/fr/v1/api/lang/array/lastIndexOf)

Retourne l’index de la dernière occurrence d’une valeur, ou `undefined`.

### [findDuplicates](/fr/v1/api/lang/array/findDuplicates)

Recherche les valeurs primitives ou temporelles répétées, ou retourne `undefined`.

## Lire les éléments et la longueur

### [at](/fr/v1/api/lang/array/at)

Lit un élément par son index en tenant compte de son absence possible.

### [first](/fr/v1/api/lang/array/first)

Lit le premier élément en tenant compte des garanties de longueur.

### [last](/fr/v1/api/lang/array/last)

Lit le dernier élément en tenant compte des garanties de longueur.

### [length](/fr/v1/api/lang/array/length)

Retourne la longueur en tenant compte des contraintes du tableau.

## Vérifier un tableau et ses éléments

### [is](/fr/v1/api/lang/array/is)

Vérifie qu’une valeur est un tableau et affine son type.

### [isLastIndex](/fr/v1/api/lang/array/isLastIndex)

Vérifie qu’un index désigne le dernier élément du tableau.

### [includes](/fr/v1/api/lang/array/includes)

Vérifie si le tableau contient une valeur.

### [notIncludes](/fr/v1/api/lang/array/notIncludes)

Vérifie si une valeur est absente du tableau.

### [every](/fr/v1/api/lang/array/every)

Vérifie que tous les éléments satisfont un prédicat.

### [some](/fr/v1/api/lang/array/some)

Vérifie qu’au moins un élément satisfait un prédicat.

### [minElements](/fr/v1/api/lang/array/minElements)

Vérifie un nombre minimal d’éléments et peut établir cette contrainte de type.

### [maxElements](/fr/v1/api/lang/array/maxElements)

Vérifie un nombre maximal d’éléments et peut établir cette contrainte de type.

### [lengthEqual](/fr/v1/api/lang/array/lengthEqual)

Vérifie un nombre exact d’éléments et peut établir cette contrainte de type.

## Ajouter et retirer aux extrémités

### [concat](/fr/v1/api/lang/array/concat)

Ajoute les éléments de tableaux à la fin.

### [prepend](/fr/v1/api/lang/array/prepend)

Ajoute les éléments de tableaux au début.

### [push](/fr/v1/api/lang/array/push)

Ajoute une ou plusieurs valeurs à la fin.

### [insert](/fr/v1/api/lang/array/insert)

Ajoute une valeur à la fin, avec la valeur comme premier argument.

### [unshift](/fr/v1/api/lang/array/unshift)

Ajoute une ou plusieurs valeurs au début.

### [pop](/fr/v1/api/lang/array/pop)

Retourne le tableau sans son dernier élément.

### [shift](/fr/v1/api/lang/array/shift)

Retourne le tableau sans son premier élément.

## Modifier par index ou par recherche

### [set](/fr/v1/api/lang/array/set)

Remplace la valeur à un index.

### [fill](/fr/v1/api/lang/array/fill)

Remplace une plage d’éléments par une même valeur.

### [fillAll](/fr/v1/api/lang/array/fillAll)

Remplace tous les éléments par une même valeur.

### [copyWithin](/fr/v1/api/lang/array/copyWithin)

Copie une portion du tableau vers une autre position.

### [spliceInsert](/fr/v1/api/lang/array/spliceInsert)

Insère des éléments à un index.

### [spliceDelete](/fr/v1/api/lang/array/spliceDelete)

Supprime une portion à partir d’un index.

### [spliceReplace](/fr/v1/api/lang/array/spliceReplace)

Remplace une portion à partir d’un index.

### [findAndReplace](/fr/v1/api/lang/array/findAndReplace)

Remplace le premier élément qui satisfait un prédicat, ou retourne `undefined`.

### [findAndSpliceInsert](/fr/v1/api/lang/array/findAndSpliceInsert)

Insère des éléments avant le premier élément correspondant à un prédicat, ou retourne `undefined`.

### [findAndSpliceDelete](/fr/v1/api/lang/array/findAndSpliceDelete)

Supprime des éléments à partir du premier élément correspondant à un prédicat, ou retourne `undefined`.

### [findAndSpliceReplace](/fr/v1/api/lang/array/findAndSpliceReplace)

Remplace une portion à partir du premier élément correspondant à un prédicat, ou retourne `undefined`.

## Regrouper et réduire

### [group](/fr/v1/api/lang/array/group)

Répartit les valeurs produites dans des groupes nommés.

### [reduce](/fr/v1/api/lang/array/reduce)

Réduit le tableau avec un accumulateur et permet d’interrompre le parcours.

### [reduceRight](/fr/v1/api/lang/array/reduceRight)

Réduit le tableau de droite à gauche avec le contrat de `reduce`.

## Ordonner les éléments

### [reverse](/fr/v1/api/lang/array/reverse)

Inverse l’ordre des éléments dans une nouvelle copie.

### [sort](/fr/v1/api/lang/array/sort)

Trie une copie du tableau avec une fonction de comparaison.

## Créer un tableau

### [from](/fr/v1/api/lang/array/from)

Construit un tableau à partir d’une source itérable, de type tableau ou asynchrone.

### [coalescing](/fr/v1/api/lang/array/coalescing)

Place une valeur dans un tableau ou conserve le tableau fourni.
