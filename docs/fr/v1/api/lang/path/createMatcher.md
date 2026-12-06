---
title: "DPath.createMatcher | sélectionner des chemins par motif"
description: "DPath.createMatcher permet de sélectionner des chemins par motif."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "computeRelative"
  link: "/fr/v1/api/lang/path/computeRelative"
next:
  text: "Path"
  link: "/fr/v1/api/lang/path/"
---

# createMatcher

`DPath.createMatcher` construit une fonction de vérification réutilisable à partir d’un ou plusieurs motifs. Appelez ensuite cette fonction avec chaque chemin à sélectionner. Les motifs positifs sélectionnent les chemins et les motifs précédés de `!` les excluent.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/path/createMatcher.ts-->
```

## Syntaxe

```ts
export function createMatcher(
	patterns: string | readonly string[],
): PathMatcher;
```

### Types auxiliaires

```ts
export type AnyPath = string & (Path | Absolute | Segment);

export type PathMatcher<
	GenericPath extends AnyPath = AnyPath,
> = (path: GenericPath) => boolean;
```

## Paramètres

- `patterns` : motif ou tableau de motifs. Les motifs sont des chaînes de configuration et ne sont pas eux-mêmes des chemins contraints.

## Valeur de retour

Retourne une fonction qui reçoit un chemin portant `Path`, `Absolute` ou `Segment` et retourne un booléen. Elle ne valide pas la chaîne et n’affine pas son type. Elle ne consulte pas le système de fichiers.

## Syntaxe des motifs

- `*` correspond à zéro ou plusieurs caractères dans un segment. `?` correspond à un seul caractère hors séparateur.
- `**/` correspond à zéro ou plusieurs segments. Un `**` final, placé au début d’un segment, peut traverser les séparateurs.
- `[abc]`, `[a-z]` et `[!abc]` définissent une classe de caractères. Les classes POSIX reconnues incluent notamment `[[:digit:]]` et `[[:alpha:]]`. Une classe ne correspond jamais à `/`.
- Un motif sans `/` peut correspondre à un segment à n’importe quelle profondeur. Un motif contenant `/` est ancré au début du chemin, avec ou sans `/` initial dans le chemin vérifié. Un motif commençant par `/` cible les chemins absolus, tandis que `./` cible le début des chemins relatifs.
- Une correspondance peut se terminer à la fin du chemin ou avant un `/`. Ainsi, `dist` sélectionne aussi `dist/index.ts`. Un `/` final dans le motif n’exige pas que la ressource soit un dossier, car seule la chaîne est examinée.
- `!` en début de motif définit une exclusion. Une règle positive au moins doit correspondre et toute exclusion correspondante l’emporte, quel que soit l’ordre des motifs. Une liste composée uniquement d’exclusions ne sélectionne rien.
- `\` échappe le caractère suivant. Les lignes vides et celles qui commencent par `#` sont ignorées. Les espaces finaux non échappés sont retirés.

Ces règles s’inspirent des motifs de sélection de chemins, mais ne constituent pas une promesse de compatibilité complète avec `.gitignore`.
## Voir aussi

- [DPath.is](/fr/v1/api/lang/path/is) : vérifier et typer une chaîne comme chemin.
- [DPath.declarePath](/fr/v1/api/lang/path/declarePath) : déclarer un chemin littéral.
