---
title: "DChrono.subtractWeeks | référence API Chrono"
description: "DChrono.subtractWeeks soustrait un nombre de semaines à une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "addWeeks"
  link: "/fr/v1/api/lang/chrono/addWeeks"
next:
  text: "addDays"
  link: "/fr/v1/api/lang/chrono/addDays"
---

# subtractWeeks

`DChrono.subtractWeeks` soustrait un nombre de semaines à une date.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/subtractWeeks.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function subtractWeeks<
	GenericDate extends TheDate | SerializedTheDate,
	GenericWeek extends number,
>(
	week: GenericWeek,
): (
	date: GenericDate,
) => TheDate;
```

### Signature directe

```ts
export function subtractWeeks<
	GenericDate extends TheDate | SerializedTheDate,
	GenericWeek extends number,
>(
	date: GenericDate,
	week: GenericWeek,
): TheDate;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.
- `week` : nombre de semaines à soustraire. Une valeur négative inverse le sens de l’opération.

## Valeur de retour

Retourne une nouvelle `TheDate`. La date initiale reste inchangée. La forme curifiée fournit le décalage avant la date, ce qui permet son utilisation dans un `pipe`.

Une semaine représente exactement sept jours de 24 heures. Le calcul porte sur le timestamp et ne suit pas les changements d’heure d’un fuseau local.

La quantité peut être fractionnaire. Le timestamp obtenu est arrondi à la milliseconde, borné à l’intervalle des dates Chrono et ramené à zéro si le calcul produit `NaN`.

## Voir aussi

- [DChrono.addWeeks](/fr/v1/api/lang/chrono/addWeeks) : effectuer l’opération inverse.
