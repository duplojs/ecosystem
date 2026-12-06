---
title: "DPath.isSegment | vérifier un segment"
description: "DPath.isSegment vérifie si une chaîne représente un segment unique de chemin."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isAbsolute"
  link: "/fr/v1/api/lang/path/isAbsolute"
next:
  text: "getBaseName"
  link: "/fr/v1/api/lang/path/getBaseName"
---

# isSegment

`DPath.isSegment` vérifie si une chaîne représente un segment unique de chemin.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/path/isSegment.ts-->
```

## Syntaxe

```ts
export function isSegment<
	GenericValue extends string,
>(
	value: GenericValue,
): value is (
	GenericValue extends Segment
		? GenericValue
		: IsLiteralSegmentPath<GenericValue> extends true
			? GenericValue
			: DString.IsLiteral<GenericValue> extends true
				? never
				: GenericValue & Segment
);
```

## Paramètres

- `value` : chaîne à vérifier sans la modifier.

## Valeur de retour

Retourne `true` si la chaîne est non vide, différente de `.` et `..`, et ne contient ni `/` ni caractère nul. Retourne `false` sinon. Un point à l’intérieur ou au début d’un autre nom est accepté, comme dans `.env` ou `index.ts`.

Dans la branche de succès, une `string` dont le contenu est inconnu reçoit la contrainte `Segment`. Un littéral déjà reconnu comme valide conserve son type littéral sans ajout de contrainte. Utilisez [`DPath.declareSegment`](/fr/v1/api/lang/path/declareSegment) pour déclarer explicitement un littéral contraint.

La vérification ne normalise pas la chaîne et ne consulte pas le système de fichiers.

## Voir aussi

- [DPath.is](/fr/v1/api/lang/path/is) : vérifier un chemin entier.
- [DPath.concatSegment](/fr/v1/api/lang/path/concatSegment) : concaténer des segments validés.
