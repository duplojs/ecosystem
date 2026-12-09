---
title: "DChrono.serialize - Référence API Chrono"
description: "DChrono.serialize sérialise une date ou une durée pour la transmettre ou la stocker."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isTime"
  link: "/fr/v1/api/lang/chrono/isTime"
next:
  text: "isSerializedTheDate"
  link: "/fr/v1/api/lang/chrono/isSerializedTheDate"
---

# serialize

`DChrono.serialize` sérialise une date ou une durée pour la transmettre ou la stocker.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/serialize.ts-->
```

## Syntaxe

```ts
export function serialize(
	input: TheDate,
): SerializedTheDate;

export function serialize(
	input: TheTime,
): SerializedTheTime;
```

## Paramètres

- `input` : instance `TheDate` ou `TheTime`.

## Valeur de retour

Retourne une chaîne `SerializedTheDate` pour une date ou `SerializedTheTime` pour une durée. Le format associe le préfixe `date` ou `time`, la valeur absolue en millisecondes et un signe final. Le signe est `-` pour zéro et les valeurs négatives. Ces chaînes identifient la nature de la valeur lors d’un échange JSON ou d’un stockage. Les instances utilisent aussi ce format avec `JSON.stringify`.

## Voir aussi

- [DChrono.isSerializedTheDate](/fr/v1/api/lang/chrono/isSerializedTheDate) : reconnaître une date sérialisée reçue.
- [DChrono.isSerializedTheTime](/fr/v1/api/lang/chrono/isSerializedTheTime) : reconnaître une durée sérialisée reçue.
- [DChrono.createTimeOrThrow](/fr/v1/api/lang/chrono/createTimeOrThrow) : reconstruire une durée sérialisée.
