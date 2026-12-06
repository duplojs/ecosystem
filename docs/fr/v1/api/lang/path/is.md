---
title: "DPath.is | vérifier un chemin"
description: "DPath.is vérifie si une chaîne respecte la syntaxe normalisée d’un chemin Unix, relatif ou absolu."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createSegmentOrThrow"
  link: "/fr/v1/api/lang/path/createSegmentOrThrow"
next:
  text: "isAbsolute"
  link: "/fr/v1/api/lang/path/isAbsolute"
---

# is

`DPath.is` vérifie si une chaîne respecte la syntaxe normalisée d’un chemin Unix, relatif ou absolu.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/path/is.ts-->
```

## Syntaxe

```ts
export function is<
	GenericPath extends string,
>(
	value: GenericPath,
): value is (
	GenericPath extends (Path | Absolute)
		? GenericPath
		: IsLiteralPath<GenericPath> extends true
			? GenericPath
			: DString.IsLiteral<GenericPath> extends true
				? never
				: GenericPath & Path
);
```

## Paramètres

- `value` : chaîne à vérifier sans la modifier.

## Valeur de retour

Retourne `true` si la chaîne est un chemin valide et `false` sinon. Dans la branche de succès, une `string` dont le contenu est inconnu reçoit la contrainte `Path`. Les contraintes déjà présentes sont conservées.

Pour un littéral dont la validité est connue par TypeScript, le prédicat conserve le type littéral sans lui ajouter `Path`. Pour obtenir explicitement la contrainte depuis un littéral valide, utilisez [`DPath.declarePath`](/fr/v1/api/lang/path/declarePath).

## Points d’attention

La chaîne doit être non vide et ne pas contenir de caractère nul, de séparateurs `/` répétés ou de `/` final, sauf pour la racine `/`. Le segment `.` est accepté seul, mais pas dans un chemin plus long. Dans un chemin relatif, les segments `..` ne sont acceptés qu’au début. Ils sont interdits dans un chemin absolu. La barre inverse est un caractère ordinaire.

La fonction vérifie la chaîne telle quelle sans la normaliser ni accéder au système de fichiers.

## Voir aussi

- [DPath.normalize](/fr/v1/api/lang/path/normalize) : normaliser une chaîne avant de l’utiliser comme chemin.
- [DPath.isAbsolute](/fr/v1/api/lang/path/isAbsolute) : vérifier aussi que le chemin est absolu.
- [DPath.isSegment](/fr/v1/api/lang/path/isSegment) : vérifier un segment unique.
