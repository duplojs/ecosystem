---
title: "DChrono.subtractMilliseconds - Référence API Chrono"
description: "DChrono.subtractMilliseconds soustrait un nombre de millisecondes à une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "addMilliseconds"
  link: "/fr/v1/api/lang/chrono/addMilliseconds"
next:
  text: "equalDate"
  link: "/fr/v1/api/lang/chrono/equalDate"
---

# subtractMilliseconds

`DChrono.subtractMilliseconds` soustrait un nombre de millisecondes à une date.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/subtractMilliseconds.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function subtractMilliseconds<
	GenericDate extends TheDate | SerializedTheDate,
	GenericMillisecond extends number,
>(
	millisecond: GenericMillisecond,
): (
	date: GenericDate,
) => TheDate;
```

### Signature directe

```ts
export function subtractMilliseconds<
	GenericDate extends TheDate | SerializedTheDate,
	GenericMillisecond extends number,
>(
	date: GenericDate,
	millisecond: GenericMillisecond,
): TheDate;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.
- `millisecond` : nombre de millisecondes à soustraire. Une valeur négative inverse le sens de l’opération.

## Valeur de retour

Retourne une nouvelle `TheDate`. La date initiale reste inchangée. La forme curifiée fournit le décalage avant la date, ce qui permet son utilisation dans un `pipe`.

La quantité peut être fractionnaire. Le timestamp obtenu est arrondi à la milliseconde, borné à l’intervalle des dates Chrono et ramené à zéro si le calcul produit `NaN`.

## Voir aussi

- [DChrono.addMilliseconds](/fr/v1/api/lang/chrono/addMilliseconds) : effectuer l’opération inverse.
