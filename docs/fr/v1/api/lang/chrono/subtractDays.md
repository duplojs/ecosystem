---
title: "DChrono.subtractDays - Référence API Chrono"
description: "DChrono.subtractDays soustrait un nombre de jours à une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "addDays"
  link: "/fr/v1/api/lang/chrono/addDays"
next:
  text: "addHours"
  link: "/fr/v1/api/lang/chrono/addHours"
---

# subtractDays

`DChrono.subtractDays` soustrait un nombre de jours à une date.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/subtractDays.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function subtractDays<
	GenericDate extends TheDate | SerializedTheDate,
	GenericDay extends number,
>(
	day: GenericDay,
): (
	date: GenericDate,
) => TheDate;
```

### Signature directe

```ts
export function subtractDays<
	GenericDate extends TheDate | SerializedTheDate,
	GenericDay extends number,
>(
	date: GenericDate,
	day: GenericDay,
): TheDate;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.
- `day` : nombre de jours à soustraire. Une valeur négative inverse le sens de l’opération.

## Valeur de retour

Retourne une nouvelle `TheDate`. La date initiale reste inchangée. La forme curifiée fournit le décalage avant la date, ce qui permet son utilisation dans un `pipe`.

Un jour représente exactement 24 heures. Le calcul porte sur le timestamp et ne suit pas les changements d’heure d’un fuseau local.

La quantité peut être fractionnaire. Le timestamp obtenu est arrondi à la milliseconde, borné à l’intervalle des dates Chrono et ramené à zéro si le calcul produit `NaN`.

## Voir aussi

- [DChrono.addDays](/fr/v1/api/lang/chrono/addDays) : effectuer l’opération inverse.
