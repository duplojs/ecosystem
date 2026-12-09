---
title: "Path - Référence API de Lang"
description: "Créer, vérifier et manipuler des chemins Unix typés avec DPath."
outline: [2, 3]
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "Lang"
  link: "/fr/v1/api/lang/"
next:
  text: "declarePath"
  link: "/fr/v1/api/lang/path/declarePath"
---

# Path

`DPath` manipule des chemins **Unix** sous forme de chaînes de caractères. Un chemin représente un accès à une ressource, sans présumer de sa nature ni de son existence dans un système de fichiers.

Les contraintes de type expriment les garanties associées à ces chaînes. `Path` caractérise un chemin relatif ou absolu. `Absolute` complète `Path` pour un chemin absolu, qui commence par `/`. `Segment` caractérise un segment unique et se combine aussi avec `Path`. Ces contraintes ne modifient pas la valeur à l’exécution.

La représentation est normalisée : un chemin relatif ne commence pas par `./` et aucun séparateur final ne marque un dossier. La racine `/` fait exception. Le chemin courant est représenté par `.` et les segments `..` non résolus peuvent rester au début d’un chemin relatif.

## Comment faire les imports ?

Le sous-export donne accès aux fonctions du domaine et facilite le tree shaking. Le package principal expose aussi le namespace `DPath`.

```ts
import * as DPath from "@duplojs/lang/path";
import { DPath } from "@duplojs/lang";
```

Ces imports sont des alternatives. Le nom du namespace importé peut être adapté dans chaque cas.

## Déclarer des chemins connus

### [declarePath](/fr/v1/api/lang/path/declarePath)

Déclare un littéral comme chemin après vérification par TypeScript.

### [declareAbsolutePath](/fr/v1/api/lang/path/declareAbsolutePath)

Déclare un littéral comme chemin absolu après vérification par TypeScript.

### [declareSegment](/fr/v1/api/lang/path/declareSegment)

Déclare un littéral comme segment unique après vérification par TypeScript.

## Normaliser et créer des chemins

### [normalize](/fr/v1/api/lang/path/normalize)

Normalise une chaîne et retourne le chemin obtenu ou `null`.

### [create](/fr/v1/api/lang/path/create)

Normalise et valide un chemin en retournant un Either.

### [createOrThrow](/fr/v1/api/lang/path/createOrThrow)

Normalise et valide un chemin ou lève une erreur.

### [createAbsolute](/fr/v1/api/lang/path/createAbsolute)

Normalise et valide un chemin absolu en retournant un Either.

### [createAbsoluteOrThrow](/fr/v1/api/lang/path/createAbsoluteOrThrow)

Normalise et valide un chemin absolu ou lève une erreur.

### [createSegment](/fr/v1/api/lang/path/createSegment)

Normalise et valide un segment unique en retournant un Either.

### [createSegmentOrThrow](/fr/v1/api/lang/path/createSegmentOrThrow)

Normalise et valide un segment unique ou lève une erreur.

## Vérifier des chemins

### [is](/fr/v1/api/lang/path/is)

Vérifie la syntaxe d’un chemin et affine son type.

### [isAbsolute](/fr/v1/api/lang/path/isAbsolute)

Vérifie qu’une chaîne est un chemin absolu et affine son type.

### [isSegment](/fr/v1/api/lang/path/isSegment)

Vérifie qu’une chaîne est un segment unique et affine son type.

## Extraire les parties d’un chemin

### [getBaseName](/fr/v1/api/lang/path/getBaseName)

Retourne le dernier segment, avec ou sans son extension.

### [getExtensionName](/fr/v1/api/lang/path/getExtensionName)

Retourne l’extension du dernier segment, avec ou sans le point.

### [getParentFolderPath](/fr/v1/api/lang/path/getParentFolderPath)

Retourne le chemin du dossier parent.

## Assembler et résoudre des chemins

### [concatSegment](/fr/v1/api/lang/path/concatSegment)

Concatène des segments sans ajouter de séparateur.

### [resolveRelative](/fr/v1/api/lang/path/resolveRelative)

Résout une suite de chemins relatifs ou absolus en un chemin normalisé.

### [resolveFrom](/fr/v1/api/lang/path/resolveFrom)

Résout des chemins depuis une origine absolue, avec une option pour rester dans cette origine.

### [computeRelative](/fr/v1/api/lang/path/computeRelative)

Calcule le chemin relatif entre deux chemins absolus.

## Sélectionner des chemins par motif

### [createMatcher](/fr/v1/api/lang/path/createMatcher)

Crée un prédicat à partir de motifs glob inclusifs et exclusifs.
