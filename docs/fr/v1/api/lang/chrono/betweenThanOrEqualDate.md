---
title: "DChrono.betweenThanOrEqualDate - Référence API Chrono"
description: "DChrono.betweenThanOrEqualDate vérifie si une date est comprise entre deux bornes incluses."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "betweenThanDate"
  link: "/fr/v1/api/lang/chrono/betweenThanDate"
next:
  text: "equalTime"
  link: "/fr/v1/api/lang/chrono/equalTime"
---

# betweenThanOrEqualDate

`DChrono.betweenThanOrEqualDate` vérifie si une date est comprise entre deux bornes incluses.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/betweenThanOrEqualDate.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function betweenThanOrEqualDate<
	GenericDate extends TheDate | SerializedTheDate,
>(
	greater: TheDate | SerializedTheDate,
	less: TheDate | SerializedTheDate,
): (
	date: GenericDate,
) => boolean;
```

### Signature directe

```ts
export function betweenThanOrEqualDate<
	GenericDate extends TheDate | SerializedTheDate,
>(
	date: GenericDate,
	greater: TheDate | SerializedTheDate,
	less: TheDate | SerializedTheDate,
): boolean;
```

## Paramètres

- `date` : date à comparer.
- `greater` : borne inférieure de l’intervalle.
- `less` : borne supérieure de l’intervalle.

Chaque date peut être un objet `TheDate` ou une chaîne `SerializedTheDate` valide.

## Valeur de retour

Retourne `true` si la valeur est supérieure ou égale à `greater` et inférieure ou égale à `less`. Sinon, retourne `false`. Les bornes ne sont pas réordonnées. Si elles sont égales, seule cette valeur appartient à l’intervalle. La forme curifiée reçoit `greater` puis `less`, puis `date`.

## Voir aussi

- [DChrono.betweenThanDate](/fr/v1/api/lang/chrono/betweenThanDate) : comparer les bornes avec une autre règle.
- [DChrono.createDate](/fr/v1/api/lang/chrono/createDate) : construire une date Chrono.
