---
title: "DPath.create | créer un chemin normalisé"
description: "DPath.create normalise une chaîne et crée un chemin relatif ou absolu."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "normalize"
  link: "/fr/v1/api/lang/path/normalize"
next:
  text: "createOrThrow"
  link: "/fr/v1/api/lang/path/createOrThrow"
---

# create

`DPath.create` normalise une chaîne et crée un chemin relatif ou absolu.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/path/create.ts-->
```

## Syntaxe

```ts
export function create(
	value: string,
): (
	| DEither.Success<string & Path>
	| DEither.Left<"create-path-error", string>
);
```

## Paramètres

- `value` : chaîne à normaliser et à vérifier.

## Valeur de retour

Retourne un `Success` contenant le chemin normalisé avec les contraintes `Path`. Retourne un `Left<"create-path-error", string>` si la normalisation échoue. Le `Left` contient la chaîne d’origine. [`DPath.createOrThrow`](/fr/v1/api/lang/path/createOrThrow) lève une erreur dans les mêmes cas.

La normalisation échoue notamment en présence d’un caractère nul ou d’une URL `file:` reconnue et invalide. Consultez [`DPath.normalize`](/fr/v1/api/lang/path/normalize) pour les transformations appliquées.

## Voir aussi

- [DPath.createOrThrow](/fr/v1/api/lang/path/createOrThrow) : lever une erreur en cas d’échec.
- [DPath.normalize](/fr/v1/api/lang/path/normalize) : comprendre la normalisation.
