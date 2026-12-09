---
title: "DChrono.subtractTime - Référence API Chrono"
description: "DChrono.subtractTime soustrait une durée à une date ou à une autre durée."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "addTime"
  link: "/fr/v1/api/lang/chrono/addTime"
next:
  text: "getDifference"
  link: "/fr/v1/api/lang/chrono/getDifference"
---

# subtractTime

`DChrono.subtractTime` soustrait une durée à une date ou à une autre durée.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/subtractTime/index.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function subtractTime<
	GenericInput extends TheDate | SerializedTheDate,
>(
	time: TheTime | SerializedTheTime,
): (
	input: GenericInput,
) => TheDate;

export function subtractTime<
	GenericInput extends TheTime | SerializedTheTime,
>(
	time: TheTime | SerializedTheTime,
): (
	input: GenericInput,
) => TheTime;
```

### Signature directe

```ts
export function subtractTime<
	GenericInput extends TheDate | SerializedTheDate,
>(
	input: GenericInput,
	time: TheTime | SerializedTheTime,
): TheDate;

export function subtractTime<
	GenericInput extends TheTime | SerializedTheTime,
>(
	input: GenericInput,
	time: TheTime | SerializedTheTime,
): TheTime;
```

## Paramètres

- `input` : date ou durée Chrono, sous forme d’objet ou de chaîne sérialisée valide.
- `time` : durée `TheTime` ou chaîne de durée sérialisée valide à soustraire.

## Valeur de retour

Retourne une nouvelle `TheDate` si `input` est une date, ou une nouvelle `TheTime` si `input` est une durée, y compris lorsque l’entrée est sérialisée. La valeur initiale reste inchangée. La durée est soustraite en millisecondes et peut être négative.

La forme curifiée reçoit d’abord `time`, puis `input`. Dans un `pipe`, son inférence sélectionne la surcharge des dates. Pour soustraire une durée à une autre durée, utilisez la forme directe. Le résultat est borné à l’intervalle représentable par le type retourné.

## Exemples complémentaires

### Soustraire deux durées

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/subtractTime/duration.ts-->
```

## Voir aussi

- [DChrono.addTime](/fr/v1/api/lang/chrono/addTime) : effectuer l’opération inverse.
- [DChrono.createTime](/fr/v1/api/lang/chrono/createTime) : construire une durée.
- [DChrono.computeTime](/fr/v1/api/lang/chrono/computeTime) : exprimer une durée dans une unité choisie.
