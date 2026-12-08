---
title: "DChrono.betweenThanTime | référence API Chrono"
description: "DChrono.betweenThanTime vérifie si une durée est comprise entre deux bornes exclues."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "lessThanOrEqualTime"
  link: "/fr/v1/api/lang/chrono/lessThanOrEqualTime"
next:
  text: "betweenThanOrEqualTime"
  link: "/fr/v1/api/lang/chrono/betweenThanOrEqualTime"
---

# betweenThanTime

`DChrono.betweenThanTime` vérifie si une durée est comprise entre deux bornes exclues.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/betweenThanTime.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function betweenThanTime<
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
export function betweenThanTime<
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

Retourne `true` si la valeur est strictement supérieure à `greater` et strictement inférieure à `less`. Sinon, retourne `false`. Les bornes ne sont pas réordonnées. Si elles sont égales ou inversées, aucune valeur ne satisfait la comparaison. La forme curifiée reçoit `greater` puis `less`, puis `time`.

## Voir aussi

- [DChrono.betweenThanOrEqualTime](/fr/v1/api/lang/chrono/betweenThanOrEqualTime) : comparer les bornes avec une autre règle.
- [DChrono.createTime](/fr/v1/api/lang/chrono/createTime) : construire une durée Chrono.
