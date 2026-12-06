---
title: "DPath.createAbsoluteOrThrow | créer un chemin absolu"
description: "DPath.createAbsoluteOrThrow normalise une chaîne et crée un chemin absolu."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createAbsolute"
  link: "/fr/v1/api/lang/path/createAbsolute"
next:
  text: "createSegment"
  link: "/fr/v1/api/lang/path/createSegment"
---

# createAbsoluteOrThrow

`DPath.createAbsoluteOrThrow` normalise une chaîne et crée un chemin absolu.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/path/createAbsoluteOrThrow.ts-->
```

## Syntaxe

```ts
export function createAbsoluteOrThrow(
	value: string,
): string & Absolute & Path;
```

## Paramètres

- `value` : chaîne à normaliser et à vérifier.

## Valeur de retour

Retourne le chemin normalisé avec les contraintes `Absolute` et `Path`. Lève `DPath.CreateAbsolutePathError` si la normalisation échoue, ou si son résultat n’est pas absolu. La propriété `value` de l’erreur contient la chaîne d’origine. Contrairement à [`DPath.createAbsolute`](/fr/v1/api/lang/path/createAbsolute), cette variante interrompt le traitement par une exception.

La normalisation échoue notamment en présence d’un caractère nul ou d’une URL `file:` reconnue et invalide. Consultez [`DPath.normalize`](/fr/v1/api/lang/path/normalize) pour les transformations appliquées. Un chemin relatif reste relatif et est donc refusé.

## Voir aussi

- [DPath.createAbsolute](/fr/v1/api/lang/path/createAbsolute) : traiter l’échec avec un `Either`.
- [DPath.normalize](/fr/v1/api/lang/path/normalize) : comprendre la normalisation.
