---
title: "DPath.getBaseName | extraire le nom de base"
description: "DPath.getBaseName extrait le dernier segment d’un chemin, éventuellement sans sa dernière extension."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isSegment"
  link: "/fr/v1/api/lang/path/isSegment"
next:
  text: "getExtensionName"
  link: "/fr/v1/api/lang/path/getExtensionName"
---

# getBaseName

`DPath.getBaseName` extrait le dernier segment d’un chemin, éventuellement sans sa dernière extension.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/path/getBaseName.ts-->
```

## Syntaxe

```ts
export function getBaseName<
	GenericPath extends AnyPath,
>(
	path: GenericPath,
	params?: GetBaseNameParams,
): (string & Segment & Path) | null;
```

### Types auxiliaires

```ts
export type AnyPath = string & (Path | Absolute | Segment);

export interface GetBaseNameParams {
	removeExtension?: boolean;
}
```

## Paramètres

- `path` : chemin portant au moins une des contraintes `Path`, `Absolute` ou `Segment`.
- `params` : options d’extraction. `removeExtension` retire la dernière extension lorsqu’il vaut `true`. Il vaut `false` par défaut.

## Valeur de retour

Retourne le dernier segment avec les contraintes `Segment` et `Path`, ou `null` si le résultat n’est pas un segment valide. C’est notamment le cas pour `/`, `.` et un chemin terminé par `..`.

Une extension est le suffixe non vide qui suit le dernier point, lorsque ce point n’est pas le premier caractère du nom. Ainsi, l’option conserve `.env` et transforme `index.test.ts` en `index.test`. Si la suppression produit `.` ou `..`, le résultat est `null`.

## Voir aussi

- [DPath.getExtensionName](/fr/v1/api/lang/path/getExtensionName) : extraire la dernière extension.
- [DPath.getParentFolderPath](/fr/v1/api/lang/path/getParentFolderPath) : obtenir la partie qui précède le dernier segment.
