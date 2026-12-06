---
title: "DPath.getParentFolderPath | extraire le chemin parent"
description: "DPath.getParentFolderPath extrait le chemin du dossier parent d’un chemin."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "getExtensionName"
  link: "/fr/v1/api/lang/path/getExtensionName"
next:
  text: "concatSegment"
  link: "/fr/v1/api/lang/path/concatSegment"
---

# getParentFolderPath

`DPath.getParentFolderPath` extrait le chemin du dossier parent d’un chemin.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/path/getParentFolderPath.ts-->
```

## Syntaxe

```ts
export function getParentFolderPath<
	GenericPath extends AnyPath,
>(
	path: GenericPath,
): (
	| (
		& string
		& Path
		& (
			GenericPath extends Absolute
				? Absolute
				: unknown
		)
	)
	| null
);
```

### Type auxiliaire

```ts
export type AnyPath = string & (Path | Absolute | Segment);
```

## Paramètres

- `path` : chemin portant au moins une des contraintes `Path`, `Absolute` ou `Segment`.

## Valeur de retour

Retourne le chemin parent avec la contrainte `Path`, ou `null` pour la racine `/`. Si le type de l’entrée porte `Absolute`, le résultat non nul conserve aussi `Absolute`.

Pour un chemin absolu directement sous la racine, le parent est `/`. Pour un segment relatif isolé, le parent est `.`. Le parent de `.` est `..` et celui d’un chemin composé uniquement de segments `..` ajoute un segment `..`.

Ces opérations portent sur la représentation du chemin. Elles ne vérifient pas si une ressource ou un dossier existe.

## Voir aussi

- [DPath.getBaseName](/fr/v1/api/lang/path/getBaseName) : obtenir le dernier segment du chemin.
- [DPath.isAbsolute](/fr/v1/api/lang/path/isAbsolute) : vérifier et typer un chemin absolu.
