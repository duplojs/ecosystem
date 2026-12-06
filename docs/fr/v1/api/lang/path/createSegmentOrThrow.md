---
title: "DPath.createSegmentOrThrow | créer un chemin à partir d’un segment"
description: "DPath.createSegmentOrThrow normalise une chaîne et crée un chemin constitué d’un seul segment."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createSegment"
  link: "/fr/v1/api/lang/path/createSegment"
next:
  text: "is"
  link: "/fr/v1/api/lang/path/is"
---

# createSegmentOrThrow

`DPath.createSegmentOrThrow` normalise une chaîne et crée un chemin constitué d’un seul segment.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/path/createSegmentOrThrow.ts-->
```

## Syntaxe

```ts
export function createSegmentOrThrow(
	value: string,
): string & Segment & Path;
```

## Paramètres

- `value` : chaîne à normaliser et à vérifier.

## Valeur de retour

Retourne le chemin normalisé avec les contraintes `Segment` et `Path`. Lève `DPath.CreateSegmentPathError` si la normalisation échoue, ou si son résultat n’est pas un segment unique. La propriété `value` de l’erreur contient la chaîne d’origine. Contrairement à [`DPath.createSegment`](/fr/v1/api/lang/path/createSegment), cette variante interrompt le traitement par une exception.

La normalisation échoue notamment en présence d’un caractère nul ou d’une URL `file:` reconnue et invalide. Consultez [`DPath.normalize`](/fr/v1/api/lang/path/normalize) pour les transformations appliquées. La vérification porte sur le résultat normalisé : `src/../index.ts` devient un segment valide, mais `.` et `..` ne sont pas des segments valides.

## Voir aussi

- [DPath.createSegment](/fr/v1/api/lang/path/createSegment) : traiter l’échec avec un `Either`.
- [DPath.normalize](/fr/v1/api/lang/path/normalize) : comprendre la normalisation.
