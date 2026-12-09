---
title: "DChrono.betweenThanDate - Référence API Chrono"
description: "DChrono.betweenThanDate vérifie si une date est comprise entre deux bornes exclues."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "lessThanOrEqualDate"
  link: "/fr/v1/api/lang/chrono/lessThanOrEqualDate"
next:
  text: "betweenThanOrEqualDate"
  link: "/fr/v1/api/lang/chrono/betweenThanOrEqualDate"
---

# betweenThanDate

`DChrono.betweenThanDate` vérifie si une date est comprise entre deux bornes exclues.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/betweenThanDate.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function betweenThanDate<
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
export function betweenThanDate<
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

Retourne `true` si la valeur est strictement supérieure à `greater` et strictement inférieure à `less`. Sinon, retourne `false`. Les bornes ne sont pas réordonnées. Si elles sont égales ou inversées, aucune valeur ne satisfait la comparaison. La forme curifiée reçoit `greater` puis `less`, puis `date`.

## Voir aussi

- [DChrono.betweenThanOrEqualDate](/fr/v1/api/lang/chrono/betweenThanOrEqualDate) : comparer les bornes avec une autre règle.
- [DChrono.createDate](/fr/v1/api/lang/chrono/createDate) : construire une date Chrono.
