---
title: "DChrono.subtractMonths - Référence API Chrono"
description: "DChrono.subtractMonths soustrait un nombre de mois à une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "addMonths"
  link: "/fr/v1/api/lang/chrono/addMonths"
next:
  text: "addWeeks"
  link: "/fr/v1/api/lang/chrono/addWeeks"
---

# subtractMonths

`DChrono.subtractMonths` soustrait un nombre de mois à une date.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/subtractMonths/index.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function subtractMonths<
	GenericDate extends TheDate | SerializedTheDate,
	GenericMonth extends number,
>(
	month: GenericMonth,
): (
	date: GenericDate,
) => TheDate;
```

### Signature directe

```ts
export function subtractMonths<
	GenericDate extends TheDate | SerializedTheDate,
	GenericMonth extends number,
>(
	date: GenericDate,
	month: GenericMonth,
): TheDate;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.
- `month` : nombre de mois à soustraire. Une valeur négative inverse le sens de l’opération.

## Valeur de retour

Retourne une nouvelle `TheDate`. La date initiale reste inchangée. La forme curifiée fournit le décalage avant la date, ce qui permet son utilisation dans un `pipe`.

Le calcul modifie la composante mois en UTC en conservant le jour et l’heure. Si le jour n’existe pas dans le mois obtenu, le dépassement est reporté dans le mois suivant. Les changements de mois et d’année sont pris en compte. Ainsi, l’opération inverse ne retrouve pas toujours la date de départ.

Utilisez une quantité entière pour exprimer un nombre de mois. La signature accepte tout `number` et la composante calendaire calculée est convertie en entier.

## Exemples complémentaires

### Reporter un jour inexistant

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/subtractMonths/overflow.ts-->
```

## Voir aussi

- [DChrono.addMonths](/fr/v1/api/lang/chrono/addMonths) : effectuer l’opération inverse.
