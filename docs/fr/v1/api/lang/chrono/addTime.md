---
title: "DChrono.addTime | référence API Chrono"
description: "DChrono.addTime ajoute une durée à une date ou à une autre durée."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "round"
  link: "/fr/v1/api/lang/chrono/round"
next:
  text: "subtractTime"
  link: "/fr/v1/api/lang/chrono/subtractTime"
---

# addTime

`DChrono.addTime` ajoute une durée à une date ou à une autre durée.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/addTime/index.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function addTime<
	GenericInput extends (
		| TheDate
		| SerializedTheDate
		| TheTime
		| SerializedTheTime
	),
>(
	time: TheTime | SerializedTheTime,
): (
	input: GenericInput,
) => (
	GenericInput extends (
		| TheDate
		| SerializedTheDate
	)
		? TheDate
		: GenericInput extends (
			| TheTime
			| SerializedTheTime
		)
			? TheTime
			: never
);
```

### Signature directe

```ts
export function addTime<
	GenericInput extends (
		| TheDate
		| SerializedTheDate
		| TheTime
		| SerializedTheTime
	),
>(
	input: GenericInput,
	time: TheTime | SerializedTheTime,
): (
	GenericInput extends (
		| TheDate
		| SerializedTheDate
	)
		? TheDate
		: GenericInput extends (
			| TheTime
			| SerializedTheTime
		)
			? TheTime
			: never
);
```

## Paramètres

- `input` : date ou durée Chrono, sous forme d’objet ou de chaîne sérialisée valide.
- `time` : durée `TheTime` ou chaîne de durée sérialisée valide à ajouter.

## Valeur de retour

Retourne une nouvelle `TheDate` si `input` est une date, ou une nouvelle `TheTime` si `input` est une durée, y compris lorsque l’entrée est sérialisée. La valeur initiale reste inchangée. La durée est ajoutée en millisecondes et peut être négative.

La forme curifiée reçoit d’abord `time`, puis `input`. Elle permet de composer l’opération dans un `pipe`. Le résultat est borné à l’intervalle représentable par le type retourné.

## Exemples complémentaires

### Composer des durées

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/addTime/duration.ts-->
```

## Voir aussi

- [DChrono.subtractTime](/fr/v1/api/lang/chrono/subtractTime) : effectuer l’opération inverse.
- [DChrono.createTime](/fr/v1/api/lang/chrono/createTime) : construire une durée.
- [DChrono.computeTime](/fr/v1/api/lang/chrono/computeTime) : exprimer une durée dans une unité choisie.
