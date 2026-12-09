---
title: "DObject.isSimple - Référence API Object"
description: "DObject.isSimple vérifie si un objet est simple d’un objet."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "discriminate"
  link: "/fr/v1/api/lang/object/discriminate"
next:
  text: "pick"
  link: "/fr/v1/api/lang/object/pick"
---

# isSimple

`DObject.isSimple` indique si un objet est considéré comme simple par DuploJS. Cette vérification peut servir à distinguer des données ordinaires de certaines instances comme `Date`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/isSimple.ts-->
```

## Syntaxe

```ts
export function isSimple(input: object): boolean;
```

## Paramètres

- `input` : objet à examiner. Pour une valeur `unknown`, vérifiez d’abord qu’il s’agit d’un objet avec `DObject.is`.

## Valeur de retour

Retourne un booléen, sans affiner le type de `input`. La fonction teste `input.constructor` : le résultat est `true` si cette propriété vaut `undefined` ou si son nom vaut `"Object"`. Elle ne vérifie ni les propriétés imbriquées ni directement le prototype. Un constructeur personnalisé ou masqué peut donc modifier le résultat.

## Voir aussi

- [DObject.countKeys](/fr/v1/api/lang/object/countKeys) : compter les propriétés propres énumérables.
