---
title: "DPath.createOrThrow | créer un chemin normalisé"
description: "DPath.createOrThrow normalise une chaîne et crée un chemin relatif ou absolu."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "create"
  link: "/fr/v1/api/lang/path/create"
next:
  text: "createAbsolute"
  link: "/fr/v1/api/lang/path/createAbsolute"
---

# createOrThrow

`DPath.createOrThrow` normalise une chaîne et crée un chemin relatif ou absolu.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/path/createOrThrow.ts-->
```

## Syntaxe

```ts
export function createOrThrow(
	value: string,
): string & Path;
```

## Paramètres

- `value` : chaîne à normaliser et à vérifier.

## Valeur de retour

Retourne le chemin normalisé avec les contraintes `Path`. Lève `DPath.CreatePathError` si la normalisation échoue. La propriété `value` de l’erreur contient la chaîne d’origine. Contrairement à [`DPath.create`](/fr/v1/api/lang/path/create), cette variante interrompt le traitement par une exception.

La normalisation échoue notamment en présence d’un caractère nul ou d’une URL `file:` reconnue et invalide. Consultez [`DPath.normalize`](/fr/v1/api/lang/path/normalize) pour les transformations appliquées.

## Voir aussi

- [DPath.create](/fr/v1/api/lang/path/create) : traiter l’échec avec un `Either`.
- [DPath.normalize](/fr/v1/api/lang/path/normalize) : comprendre la normalisation.
