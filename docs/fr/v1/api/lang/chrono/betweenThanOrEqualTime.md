---
title: "DChrono.betweenThanOrEqualTime | référence API Chrono"
description: "DChrono.betweenThanOrEqualTime vérifie si une durée est comprise entre deux bornes incluses."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "betweenThanTime"
  link: "/fr/v1/api/lang/chrono/betweenThanTime"
next:
  text: "eachDate"
  link: "/fr/v1/api/lang/chrono/eachDate"
---

# betweenThanOrEqualTime

`DChrono.betweenThanOrEqualTime` vérifie si une durée est comprise entre deux bornes incluses.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/betweenThanOrEqualTime/index.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function betweenThanOrEqualTime<
	GenericTime extends TheTime | SerializedTheTime,
>(
	greater: TheTime | SerializedTheTime,
	less: TheTime | SerializedTheTime,
): (
	time: GenericTime,
) => boolean;
```

### Signature directe

```ts
export function betweenThanOrEqualTime<
	GenericTime extends TheTime | SerializedTheTime,
>(
	time: GenericTime,
	greater: TheTime | SerializedTheTime,
	less: TheTime | SerializedTheTime,
): boolean;
```

## Paramètres

- `time` : durée à comparer.
- `greater` : borne inférieure de l’intervalle.
- `less` : borne supérieure de l’intervalle.

Chaque durée peut être un objet `TheTime` ou une chaîne `SerializedTheTime` valide.

## Valeur de retour

Retourne `true` si la valeur est supérieure ou égale à `greater` et inférieure ou égale à `less`. Sinon, retourne `false`. Les bornes ne sont pas réordonnées. Si elles sont égales, seule cette valeur appartient à l’intervalle. La forme curifiée reçoit `greater` puis `less`, puis `time`.

## Exemples complémentaires

### Filtrer des durées autorisées

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/betweenThanOrEqualTime/filter.ts-->
```

## Voir aussi

- [DChrono.betweenThanTime](/fr/v1/api/lang/chrono/betweenThanTime) : comparer les bornes avec une autre règle.
- [DChrono.createTime](/fr/v1/api/lang/chrono/createTime) : construire une durée Chrono.
