---
title: "DChrono.isSerializedTheDate | référence API Chrono"
description: "DChrono.isSerializedTheDate vérifie une chaîne de date sérialisée reçue au runtime."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "serialize"
  link: "/fr/v1/api/lang/chrono/serialize"
next:
  text: "isSerializedTheTime"
  link: "/fr/v1/api/lang/chrono/isSerializedTheTime"
---

# isSerializedTheDate

`DChrono.isSerializedTheDate` vérifie une chaîne de date sérialisée reçue au runtime.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/isSerializedTheDate.ts-->
```

## Syntaxe

```ts
export function isSerializedTheDate(
	value: string,
): value is SerializedTheDate;
```

## Paramètres

- `value` : chaîne à vérifier.

## Valeur de retour

Retourne `true` si la chaîne respecte le format reconnu et si son timestamp est un entier sûr strictement compris entre -8 640 000 000 000 000 et 8 640 000 000 000 000 millisecondes. Dans la branche vraie, TypeScript réduit `value` au type `SerializedTheDate`. Ce type décrit la forme de la chaîne, tandis que le prédicat vérifie aussi la valeur au runtime.

Le format produit par `serialize` commence par `date`, suivi de la valeur absolue en millisecondes et d’un signe final `+` ou `-`.

## Voir aussi

- [DChrono.serialize](/fr/v1/api/lang/chrono/serialize) : produire une chaîne Chrono pour le transport.
- [DChrono.toTimestamp](/fr/v1/api/lang/chrono/toTimestamp) : lire un timestamp en millisecondes.
