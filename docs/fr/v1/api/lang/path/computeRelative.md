---
title: "DPath.computeRelative | calculer un chemin relatif"
description: "DPath.computeRelative permet de calculer un chemin relatif."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "resolveFrom"
  link: "/fr/v1/api/lang/path/resolveFrom"
next:
  text: "createMatcher"
  link: "/fr/v1/api/lang/path/createMatcher"
---

# computeRelative

`DPath.computeRelative` calcule le chemin à parcourir depuis une source absolue pour atteindre une destination absolue. Les deux arguments sont traités comme des chemins de référence, sans distinction entre fichier et dossier.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/path/computeRelative.ts-->
```

## Syntaxe

```ts
export function computeRelative<
	GenericSourcePath extends string & Absolute,
	GenericDestinationPath extends string & Absolute,
>(
	source: GenericSourcePath,
	destination: GenericDestinationPath,
): string & Path;
```

## Paramètres

- `source` : chemin absolu à partir duquel le parcours commence.
- `destination` : chemin absolu à atteindre.

## Valeur de retour

Retourne un chemin relatif portant la contrainte `Path`. Les segments communs sont retirés, puis des `..` remontent depuis la source avant de suivre les segments propres à la destination. Si les deux chemins sont identiques, le résultat est `.`.

## Voir aussi

- [DPath.resolveFrom](/fr/v1/api/lang/path/resolveFrom) : résoudre le chemin calculé depuis une origine absolue.
- [DPath.declareAbsolutePath](/fr/v1/api/lang/path/declareAbsolutePath) : déclarer un chemin absolu littéral.
