---
title: "DChrono.isSerializedTheTime | référence API Chrono"
description: "DChrono.isSerializedTheTime vérifie une chaîne de durée sérialisée reçue au runtime."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isSerializedTheDate"
  link: "/fr/v1/api/lang/chrono/isSerializedTheDate"
next:
  text: "toTimestamp"
  link: "/fr/v1/api/lang/chrono/toTimestamp"
---

# isSerializedTheTime

`DChrono.isSerializedTheTime` vérifie une chaîne de durée sérialisée reçue au runtime.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/isSerializedTheTime.ts-->
```

## Syntaxe

```ts
export function isSerializedTheTime(
	value: string,
): value is SerializedTheTime;
```

## Paramètres

- `value` : chaîne à vérifier.

## Valeur de retour

Retourne `true` si la chaîne respecte le format reconnu et si sa valeur est un entier sûr strictement compris entre -9 007 199 254 740 991 et 9 007 199 254 740 991 millisecondes. Dans la branche vraie, TypeScript réduit `value` au type `SerializedTheTime`. Ce type décrit la forme de la chaîne, tandis que le prédicat vérifie aussi la valeur au runtime.

Le format produit par `serialize` commence par `time`, suivi de la valeur absolue en millisecondes et d’un signe final `+` ou `-`.

## Voir aussi

- [DChrono.serialize](/fr/v1/api/lang/chrono/serialize) : produire une chaîne Chrono pour le transport.
- [DChrono.toTimeValue](/fr/v1/api/lang/chrono/toTimeValue) : lire une durée en millisecondes.
