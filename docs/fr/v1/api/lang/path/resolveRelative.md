---
title: "DPath.resolveRelative | résoudre une suite de chemins"
description: "DPath.resolveRelative permet de résoudre une suite de chemins."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "concatSegment"
  link: "/fr/v1/api/lang/path/concatSegment"
next:
  text: "resolveFrom"
  link: "/fr/v1/api/lang/path/resolveFrom"
---

# resolveRelative

`DPath.resolveRelative` assemble et résout une suite de chemins dans leur ordre. Le premier chemin donne le point de départ. Chaque chemin suivant est ajouté au résultat, sauf un chemin absolu qui remplace tout ce qui précède.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/path/resolveRelative.ts-->
```

## Syntaxe

Le type interne `HasAbsolutePath` indique si un élément du tuple porte `Absolute`. `RequireSegments` exige au moins un élément connu par TypeScript.

```ts
export function resolveRelative<
	const GenericSegments extends readonly AnyPath[],
>(
	segments: GenericSegments & RequireSegments<GenericSegments>,
): string & Path & (
	DCommon.BreakGenericLink<
		HasAbsolutePath<GenericSegments> extends true
			? Absolute
			: unknown
	>
);
```

### Type auxiliaire

```ts
export type AnyPath = string & (Path | Absolute | Segment);
```

## Paramètres

- `segments` : tuple non vide de chemins portant au moins une des contraintes `Path`, `Absolute` ou `Segment`. Chaque élément est résolu après le précédent.

## Valeur de retour

Retourne un chemin normalisé portant `Path`. Si un élément du tuple est connu comme `Absolute`, le retour porte aussi `Absolute`. Sans chemin absolu, le résultat reste relatif. Les segments `.` sont ignorés et `..` annule le segment précédent quand cela est possible. Les remontées non résolues restent au début d’un chemin relatif, mais ne dépassent pas la racine d’un chemin absolu. Un résultat vide devient `.` ou `/` selon sa nature.

## Voir aussi

- [DPath.resolveFrom](/fr/v1/api/lang/path/resolveFrom) : résoudre depuis une origine absolue.
- [DPath.computeRelative](/fr/v1/api/lang/path/computeRelative) : calculer un parcours entre deux chemins absolus.
