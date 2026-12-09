---
title: "DChrono.toTimestamp - Référence API Chrono"
description: "DChrono.toTimestamp lit le timestamp Unix d’une date Chrono."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isSerializedTheTime"
  link: "/fr/v1/api/lang/chrono/isSerializedTheTime"
next:
  text: "toTimeValue"
  link: "/fr/v1/api/lang/chrono/toTimeValue"
---

# toTimestamp

`DChrono.toTimestamp` lit le timestamp Unix d’une date Chrono.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/toTimestamp.ts-->
```

## Syntaxe

```ts
export function toTimestamp(
	date: TheDate | SerializedTheDate,
): number;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.

## Valeur de retour

Retourne le nombre signé de millisecondes écoulées depuis le 1er janvier 1970 à 00:00 UTC. Une valeur négative précède cette origine. Cette conversion numérique convient aux échanges techniques et aux calculs.

## Voir aussi

- [DChrono.toDateISOString](/fr/v1/api/lang/chrono/toDateISOString) : obtenir une chaîne ISO UTC.
- [DChrono.serialize](/fr/v1/api/lang/chrono/serialize) : produire une chaîne Chrono pour le transport.
