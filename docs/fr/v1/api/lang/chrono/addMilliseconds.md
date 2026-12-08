---
title: "DChrono.addMilliseconds | référence API Chrono"
description: "DChrono.addMilliseconds ajoute un nombre de millisecondes à une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "subtractSeconds"
  link: "/fr/v1/api/lang/chrono/subtractSeconds"
next:
  text: "subtractMilliseconds"
  link: "/fr/v1/api/lang/chrono/subtractMilliseconds"
---

# addMilliseconds

`DChrono.addMilliseconds` ajoute un nombre de millisecondes à une date.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/addMilliseconds.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function addMilliseconds<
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
export function addMilliseconds<
	GenericDate extends TheDate | SerializedTheDate,
	GenericMillisecond extends number,
>(
	date: GenericDate,
	millisecond: GenericMillisecond,
): TheDate;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.
- `millisecond` : nombre de millisecondes à ajouter. Une valeur négative inverse le sens de l’opération.

## Valeur de retour

Retourne une nouvelle `TheDate`. La date initiale reste inchangée. La forme curifiée fournit le décalage avant la date, ce qui permet son utilisation dans un `pipe`.

La quantité peut être fractionnaire. Le timestamp obtenu est arrondi à la milliseconde, borné à l’intervalle des dates Chrono et ramené à zéro si le calcul produit `NaN`.

## Voir aussi

- [DChrono.subtractMilliseconds](/fr/v1/api/lang/chrono/subtractMilliseconds) : effectuer l’opération inverse.
