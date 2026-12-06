---
title: "DPath.getExtensionName | extraire une extension"
description: "DPath.getExtensionName extrait l’extension du dernier segment d’un chemin."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "getBaseName"
  link: "/fr/v1/api/lang/path/getBaseName"
next:
  text: "getParentFolderPath"
  link: "/fr/v1/api/lang/path/getParentFolderPath"
---

# getExtensionName

`DPath.getExtensionName` extrait l’extension du dernier segment d’un chemin.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/path/getExtensionName.ts-->
```

## Syntaxe

```ts
export function getExtensionName<
	GenericPath extends AnyPath,
>(
	path: GenericPath,
	params?: GetExtensionNameParams,
): (string & Segment & Path) | null;
```

### Types auxiliaires

```ts
export type AnyPath = string & (Path | Absolute | Segment);

export interface GetExtensionNameParams {
	withDot?: boolean;
}
```

## Paramètres

- `path` : chemin portant au moins une des contraintes `Path`, `Absolute` ou `Segment`.
- `params` : options d’extraction. `withDot` inclut le point initial lorsqu’il vaut `true`. Il vaut `false` par défaut.

## Valeur de retour

Retourne l’extension du dernier segment avec les contraintes `Segment` et `Path`, ou `null` en l’absence d’extension. Seul le suffixe après le dernier point est retenu. Ce point ne doit être ni le premier ni le dernier caractère du nom.

Ainsi, `archive.tar.gz` donne `gz`, tandis que `.env`, `file.` et `file` donnent `null`. Un nom comme `.env.local` possède l’extension `local`. La racine et les chemins dont le dernier segment est `.` ou `..` donnent aussi `null`.

## Voir aussi

- [DPath.getBaseName](/fr/v1/api/lang/path/getBaseName) : extraire le dernier segment, avec ou sans extension.
