---
title: "DPath.normalize | normaliser une représentation de chemin"
description: "DPath.normalize normalise une chaîne en chemin Unix, sans accéder au système de fichiers."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "declareSegment"
  link: "/fr/v1/api/lang/path/declareSegment"
next:
  text: "create"
  link: "/fr/v1/api/lang/path/create"
---

# normalize

`DPath.normalize` normalise une chaîne en chemin Unix, sans accéder au système de fichiers.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/path/normalize.ts-->
```

## Syntaxe

```ts
export function normalize(
	path: string,
): AnyPath | null;
```

### Type auxiliaire

```ts
export type AnyPath = string & (Path | Absolute | Segment);
```

## Paramètres

- `path` : chaîne à normaliser, éventuellement une URL `file:` reconnue.

## Valeur de retour

Retourne le chemin normalisé ou `null` si la chaîne contient un caractère nul, si une URL `file:` reconnue est invalide ou si son décodage échoue. Le type de retour ne déduit pas séparément que le résultat est absolu ou un segment.

## Points d’attention

Les séparateurs répétés et les segments `.` disparaissent. Un segment `..` supprime le segment précédent quand cela est possible. Les remontées restantes sont conservées au début d’un chemin relatif et ignorées au-dessus de la racine absolue. Un résultat relatif vide devient `.` et la racine reste `/`. La barre inverse est un caractère ordinaire, pas un séparateur.

Une URL `file:` reconnue est décodée avant la réduction. Son hôte est inclus dans le chemin, tandis que sa requête et son fragment sont ignorés.

## Voir aussi

- [DPath.create](/fr/v1/api/lang/path/create) : obtenir un `Either` et la contrainte `Path`.
- [DPath.createAbsolute](/fr/v1/api/lang/path/createAbsolute) : exiger un résultat absolu.
