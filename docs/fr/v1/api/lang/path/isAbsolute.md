---
title: "DPath.isAbsolute | vérifier un chemin absolu"
description: "DPath.isAbsolute vérifie si une chaîne est un chemin Unix absolu et normalisé."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "is"
  link: "/fr/v1/api/lang/path/is"
next:
  text: "isSegment"
  link: "/fr/v1/api/lang/path/isSegment"
---

# isAbsolute

`DPath.isAbsolute` vérifie si une chaîne est un chemin Unix absolu et normalisé.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/path/isAbsolute.ts-->
```

## Syntaxe

```ts
export function isAbsolute<
	GenericPath extends string,
>(
	value: GenericPath,
): value is (
	GenericPath extends Segment
		? never
		: GenericPath extends Absolute
			? GenericPath
			: IsLiteralAbsolutePath<GenericPath> extends true
				? GenericPath
				: DString.IsLiteral<GenericPath> extends true
					? never
					: GenericPath & Absolute
);
```

## Paramètres

- `value` : chaîne à vérifier sans la modifier.

## Valeur de retour

Retourne `true` si la chaîne commence par `/` et respecte les règles de [`DPath.is`](/fr/v1/api/lang/path/is), ou `false` sinon. La racine `/` est valide, mais un chemin contenant `..`, un séparateur répété ou un `/` final autre que la racine ne l’est pas.

Dans la branche de succès, une `string` dont le contenu est inconnu reçoit la contrainte `Absolute`. Une contrainte `Path` déjà présente est conservée. Un littéral déjà reconnu comme valide conserve son type littéral sans ajout de contrainte. Utilisez [`DPath.declareAbsolutePath`](/fr/v1/api/lang/path/declareAbsolutePath) pour déclarer explicitement un littéral contraint.

La fonction ne normalise pas la chaîne et ne consulte pas le système de fichiers.

## Voir aussi

- [DPath.is](/fr/v1/api/lang/path/is) : vérifier un chemin relatif ou absolu et consulter les règles communes.
- [DPath.getParentFolderPath](/fr/v1/api/lang/path/getParentFolderPath) : obtenir le parent en conservant la garantie absolue.
