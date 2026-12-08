---
title: "DChrono.addWeeks | référence API Chrono"
description: "DChrono.addWeeks ajoute un nombre de semaines à une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "subtractMonths"
  link: "/fr/v1/api/lang/chrono/subtractMonths"
next:
  text: "subtractWeeks"
  link: "/fr/v1/api/lang/chrono/subtractWeeks"
---

# addWeeks

`DChrono.addWeeks` ajoute un nombre de semaines à une date.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/addWeeks/index.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function addWeeks<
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
export function addWeeks<
	GenericDate extends TheDate | SerializedTheDate,
	GenericWeek extends number,
>(
	date: GenericDate,
	week: GenericWeek,
): TheDate;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.
- `week` : nombre de semaines à ajouter. Une valeur négative inverse le sens de l’opération.

## Valeur de retour

Retourne une nouvelle `TheDate`. La date initiale reste inchangée. La forme curifiée fournit le décalage avant la date, ce qui permet son utilisation dans un `pipe`.

Une semaine représente exactement sept jours de 24 heures. Le calcul porte sur le timestamp et ne suit pas les changements d’heure d’un fuseau local.

La quantité peut être fractionnaire. Le timestamp obtenu est arrondi à la milliseconde, borné à l’intervalle des dates Chrono et ramené à zéro si le calcul produit `NaN`.

## Exemples complémentaires

### Calculer une échéance

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/addWeeks/deadline.ts-->
```

## Voir aussi

- [DChrono.subtractWeeks](/fr/v1/api/lang/chrono/subtractWeeks) : effectuer l’opération inverse.
