---
title: "DPath.resolveFrom | résoudre depuis une origine absolue"
description: "DPath.resolveFrom permet de résoudre depuis une origine absolue."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "resolveRelative"
  link: "/fr/v1/api/lang/path/resolveRelative"
next:
  text: "computeRelative"
  link: "/fr/v1/api/lang/path/computeRelative"
---

# resolveFrom

`DPath.resolveFrom` résout une suite de chemins à partir d’une origine absolue. Utilisez l’option `stayInOrigin` pour refuser une résolution qui sort de cette origine ou qui aboutit à un chemin absolu fourni dans la suite.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/path/resolveFrom.ts-->
```

## Syntaxe

```ts
export function resolveFrom<
	const GenericSegments extends readonly AnyPath[],
	const GenericParams extends ResolveFromParams = never,
>(
	origin: string & Absolute,
	segments: GenericSegments & RequireSegments<GenericSegments>,
	params?: GenericParams,
): (string & Path & Absolute) | (
	DCommon.BreakGenericLink<
		GenericParams extends { stayInOrigin?: false | undefined }
			? never
			: null
	>
);
```

### Types auxiliaires

```ts
export type AnyPath = string & (Path | Absolute | Segment);

export interface ResolveFromParams {
	stayInOrigin?: boolean;
}
```

## Paramètres

- `origin` : chemin absolu servant de point de départ.
- `segments` : tuple non vide de chemins portant au moins une des contraintes `Path`, `Absolute` ou `Segment`. La suite est d’abord résolue indépendamment de l’origine.
- `params` : options facultatives. `stayInOrigin` vaut `false` par défaut. Si cette option vaut `true`, la fonction refuse une suite résolue absolue ou commençant par une remontée `..`.

## Valeur de retour

Retourne le chemin absolu résolu, avec les contraintes `Path` et `Absolute`. Si `stayInOrigin` peut valoir `true`, le retour peut aussi être `null`. Sans cette option ou avec `false`, le retour ne contient pas `null`.

La vérification porte sur la suite après sa résolution. Une suite absolue est refusée même si elle désigne un chemin sous l’origine. Sans cette option, une suite absolue remplace l’origine et une remontée peut la dépasser.

## Voir aussi

- [DPath.resolveRelative](/fr/v1/api/lang/path/resolveRelative) : résoudre une suite sans imposer d’origine absolue.
- [DPath.computeRelative](/fr/v1/api/lang/path/computeRelative) : calculer le chemin entre deux points absolus.
