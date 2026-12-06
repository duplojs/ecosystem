---
title: "DObject.keys | référence API Object"
description: "DObject.keys retourne les clés énumérables d’un objet avec leur type."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "getDeepProperty"
  link: "/fr/v1/api/lang/object/getDeepProperty"
next:
  text: "values"
  link: "/fr/v1/api/lang/object/values"
---

# keys

`DObject.keys` retourne les clés énumérables d’un objet sous forme de chaînes, en conservant les clés connues dans le type des éléments.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/keys.ts-->
```

## Syntaxe

```ts
export function keys<
	GenericObject extends object,
>(
	object: GenericObject,
): readonly `${Exclude<keyof GenericObject, symbol>}`[];
```

## Paramètres

- `object` : objet dont les clés sont parcourues.

## Valeur de retour

Retourne un tableau en lecture seule de clés chaînes. Son type est l’union des clés non symboles connues de l’objet, les clés numériques étant représentées en chaînes. Contrairement à `Object.keys`, le type n’est pas simplement `string[]`.

## Points d’attention

Le parcours inclut les propriétés énumérables héritées, contrairement à `Object.keys`, et ignore les symboles et les clés runtime internes des kinds DuploJS. Le type repose sur le type statique de l’objet, qui ne décrit pas nécessairement toutes les propriétés présentes à l’exécution.

## Voir aussi

- [DObject.values](/fr/v1/api/lang/object/values) : obtenir les valeurs des propriétés propres.
- [DObject.entries](/fr/v1/api/lang/object/entries) : obtenir les couples clé et valeur.
