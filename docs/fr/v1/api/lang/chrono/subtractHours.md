---
title: "DChrono.subtractHours | référence API Chrono"
description: "DChrono.subtractHours soustrait un nombre de heures à une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "addHours"
  link: "/fr/v1/api/lang/chrono/addHours"
next:
  text: "addMinutes"
  link: "/fr/v1/api/lang/chrono/addMinutes"
---

# subtractHours

`DChrono.subtractHours` soustrait un nombre de heures à une date.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/subtractHours.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function subtractHours<
	GenericDate extends TheDate | SerializedTheDate,
	GenericHour extends number,
>(
	hour: GenericHour,
): (
	date: GenericDate,
) => TheDate;
```

### Signature directe

```ts
export function subtractHours<
	GenericDate extends TheDate | SerializedTheDate,
	GenericHour extends number,
>(
	date: GenericDate,
	hour: GenericHour,
): TheDate;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.
- `hour` : nombre de heures à soustraire. Une valeur négative inverse le sens de l’opération.

## Valeur de retour

Retourne une nouvelle `TheDate`. La date initiale reste inchangée. La forme curifiée fournit le décalage avant la date, ce qui permet son utilisation dans un `pipe`.

La quantité peut être fractionnaire. Le timestamp obtenu est arrondi à la milliseconde, borné à l’intervalle des dates Chrono et ramené à zéro si le calcul produit `NaN`.

## Voir aussi

- [DChrono.addHours](/fr/v1/api/lang/chrono/addHours) : effectuer l’opération inverse.
