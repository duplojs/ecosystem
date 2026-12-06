---
title: "DPath.createAbsolute | créer un chemin absolu"
description: "DPath.createAbsolute normalise une chaîne et crée un chemin absolu."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createOrThrow"
  link: "/fr/v1/api/lang/path/createOrThrow"
next:
  text: "createAbsoluteOrThrow"
  link: "/fr/v1/api/lang/path/createAbsoluteOrThrow"
---

# createAbsolute

`DPath.createAbsolute` normalise une chaîne et crée un chemin absolu.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/path/createAbsolute.ts-->
```

## Syntaxe

```ts
export function createAbsolute(
	value: string,
): (
	| DEither.Success<string & Absolute & Path>
	| DEither.Left<"create-absolute-path-error", string>
);
```

## Paramètres

- `value` : chaîne à normaliser et à vérifier.

## Valeur de retour

Retourne un `Success` contenant le chemin normalisé avec les contraintes `Absolute` et `Path`. Retourne un `Left<"create-absolute-path-error", string>` si la normalisation échoue, ou si son résultat n’est pas absolu. Le `Left` contient la chaîne d’origine. [`DPath.createAbsoluteOrThrow`](/fr/v1/api/lang/path/createAbsoluteOrThrow) lève une erreur dans les mêmes cas.

La normalisation échoue notamment en présence d’un caractère nul ou d’une URL `file:` reconnue et invalide. Consultez [`DPath.normalize`](/fr/v1/api/lang/path/normalize) pour les transformations appliquées. Un chemin relatif reste relatif et est donc refusé.

## Voir aussi

- [DPath.createAbsoluteOrThrow](/fr/v1/api/lang/path/createAbsoluteOrThrow) : lever une erreur en cas d’échec.
- [DPath.normalize](/fr/v1/api/lang/path/normalize) : comprendre la normalisation.
