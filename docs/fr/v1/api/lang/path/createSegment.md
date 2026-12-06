---
title: "DPath.createSegment | créer un chemin à partir d’un segment"
description: "DPath.createSegment normalise une chaîne et crée un chemin constitué d’un seul segment."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createAbsoluteOrThrow"
  link: "/fr/v1/api/lang/path/createAbsoluteOrThrow"
next:
  text: "createSegmentOrThrow"
  link: "/fr/v1/api/lang/path/createSegmentOrThrow"
---

# createSegment

`DPath.createSegment` normalise une chaîne et crée un chemin constitué d’un seul segment.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/path/createSegment.ts-->
```

## Syntaxe

```ts
export function createSegment(
	value: string,
): (
	| DEither.Success<string & Segment & Path>
	| DEither.Left<"create-segment-path-error", string>
);
```

## Paramètres

- `value` : chaîne à normaliser et à vérifier.

## Valeur de retour

Retourne un `Success` contenant le chemin normalisé avec les contraintes `Segment` et `Path`. Retourne un `Left<"create-segment-path-error", string>` si la normalisation échoue, ou si son résultat n’est pas un segment unique. Le `Left` contient la chaîne d’origine. [`DPath.createSegmentOrThrow`](/fr/v1/api/lang/path/createSegmentOrThrow) lève une erreur dans les mêmes cas.

La normalisation échoue notamment en présence d’un caractère nul ou d’une URL `file:` reconnue et invalide. Consultez [`DPath.normalize`](/fr/v1/api/lang/path/normalize) pour les transformations appliquées. La vérification porte sur le résultat normalisé : `src/../index.ts` devient un segment valide, mais `.` et `..` ne sont pas des segments valides.

## Voir aussi

- [DPath.createSegmentOrThrow](/fr/v1/api/lang/path/createSegmentOrThrow) : lever une erreur en cas d’échec.
- [DPath.normalize](/fr/v1/api/lang/path/normalize) : comprendre la normalisation.
