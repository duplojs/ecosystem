---
title: "DTuple.from | construire un type de tuple"
description: "DTuple.from interprète les contraintes de longueur d’un tableau comme des positions de tuple."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Tuple"
  link: "/fr/v1/api/lang/tuple/"
next:
  text: "map"
  link: "/fr/v1/api/lang/tuple/map"
---

# from

`DTuple.from` interprète les garanties de longueur d’un tableau comme une structure de tuple. Les positions garanties deviennent ainsi accessibles dans le type du résultat.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/tuple/from.ts-->
```

## Syntaxe

```ts
export function from<
	GenericArray extends readonly unknown[],
>(
	source: GenericArray,
): FromOutput<GenericArray>;
```

`FromOutput` est un type interne décrit ci-dessous.

## Paramètres

- `source` : tableau ou tuple dont les garanties de longueur sont connues de TypeScript.

## Valeur de retour

Retourne la source elle-même, sans copie ni validation à l’exécution. La conversion concerne uniquement son type.

Une longueur exacte connue produit un tuple de cette longueur. Une longueur minimale connue produit un tuple avec autant de positions garanties, suivi d’un reste de longueur variable. Une borne maximale compatible est conservée. Sans longueur exacte ni minimum connu, le type source reste inchangé, même s’il possède une borne maximale.

Chaque position construite reçoit l’union des types des éléments de la source. Pour un tuple hétérogène déjà précis, la conversion peut donc perdre le type propre à chaque position.

## Voir aussi

- [DArray.lengthEqual](/fr/v1/api/lang/array/lengthEqual) : vérifier une longueur exacte avant la conversion.
- [DArray.minElements](/fr/v1/api/lang/array/minElements) : vérifier un nombre minimal d’éléments.
- [DTuple.map](/fr/v1/api/lang/tuple/map) : transformer les éléments d’un tuple non vide.
