---
title: "Number - Référence API de Lang"
description: "Comparer, vérifier et manipuler les nombres de @duplojs/lang avec DNumber."
outline: [2, 3]
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "Lang"
  link: "/fr/v1/api/lang/"
next:
  text: "greaterThan"
  link: "/fr/v1/api/lang/number/greaterThan"
---

# Number

`DNumber` propose des fonctions pour comparer et vérifier les nombres, ainsi que pour calculer et trier des collections de nombres. Les prédicats peuvent établir des contraintes de type et certaines formes curifiées facilitent la composition.

## Comment faire les imports ?

Le sous-export donne accès aux fonctions du domaine et facilite le tree shaking. Le package principal expose aussi les namespaces `DNumber` et `N`.

```ts
import * as DNumber from "@duplojs/lang/number";
import { DNumber } from "@duplojs/lang";
import { N } from "@duplojs/lang";
```

Ces imports sont des alternatives. Le nom du namespace importé peut être adapté dans chaque cas.

## Comparer à des bornes

### [greaterThan](/fr/v1/api/lang/number/greaterThan)

Vérifie qu’un nombre est strictement supérieur à une borne.

### [greaterThanOrEqual](/fr/v1/api/lang/number/greaterThanOrEqual)

Vérifie qu’un nombre est supérieur ou égal à une borne.

### [lessThan](/fr/v1/api/lang/number/lessThan)

Vérifie qu’un nombre est strictement inférieur à une borne.

### [lessThanOrEqual](/fr/v1/api/lang/number/lessThanOrEqual)

Vérifie qu’un nombre est inférieur ou égal à une borne.

### [betweenThan](/fr/v1/api/lang/number/betweenThan)

Vérifie qu’un nombre est compris entre deux bornes exclues.

### [betweenThanOrEqual](/fr/v1/api/lang/number/betweenThanOrEqual)

Vérifie qu’un nombre est compris entre deux bornes incluses.

## Vérifier les propriétés d’un nombre

### [isPositive](/fr/v1/api/lang/number/isPositive)

Vérifie qu’un nombre est positif ou nul.

### [isStrictPositive](/fr/v1/api/lang/number/isStrictPositive)

Vérifie qu’un nombre est strictement positif.

### [isNegative](/fr/v1/api/lang/number/isNegative)

Vérifie qu’un nombre est négatif ou nul.

### [isStrictNegative](/fr/v1/api/lang/number/isStrictNegative)

Vérifie qu’un nombre est strictement négatif.

### [isNotZero](/fr/v1/api/lang/number/isNotZero)

Vérifie qu’un nombre est différent de zéro.

### [isInteger](/fr/v1/api/lang/number/isInteger)

Vérifie qu’un nombre est entier.

### [isEven](/fr/v1/api/lang/number/isEven)

Vérifie que le reste de la division par deux est nul.

### [isOdd](/fr/v1/api/lang/number/isOdd)

Vérifie que le reste de la division par deux est non nul.

### [isMultipleOf](/fr/v1/api/lang/number/isMultipleOf)

Vérifie qu’un nombre est un multiple d’une valeur donnée.

### [isSafe](/fr/v1/api/lang/number/isSafe)

Vérifie qu’un nombre est fini et compris strictement entre les bornes de précision sûre.

## Calculer et trier des collections de nombres

### [sum](/fr/v1/api/lang/number/sum)

Additionne les nombres d’une collection.

### [min](/fr/v1/api/lang/number/min)

Retourne le plus petit nombre d’un tableau non vide avec `Math.min`.

### [minOf](/fr/v1/api/lang/number/minOf)

Recherche le plus petit nombre d’un tableau non vide par parcours, adapté aux grands tableaux.

### [max](/fr/v1/api/lang/number/max)

Retourne le plus grand nombre d’un tableau non vide avec `Math.max`.

### [maxOf](/fr/v1/api/lang/number/maxOf)

Recherche le plus grand nombre d’un tableau non vide par parcours, adapté aux grands tableaux.

### [sort](/fr/v1/api/lang/number/sort)

Trie une copie d’une collection de nombres par ordre croissant ou décroissant.
