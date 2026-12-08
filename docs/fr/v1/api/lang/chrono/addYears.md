---
title: "DChrono.addYears | référence API Chrono"
description: "DChrono.addYears ajoute un nombre de années à une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "getDifference"
  link: "/fr/v1/api/lang/chrono/getDifference"
next:
  text: "subtractYears"
  link: "/fr/v1/api/lang/chrono/subtractYears"
---

# addYears

`DChrono.addYears` ajoute un nombre de années à une date.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/addYears/index.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function addYears<
	GenericDate extends TheDate | SerializedTheDate,
	GenericYear extends number,
>(
	year: GenericYear,
): (
	date: GenericDate,
) => TheDate;
```

### Signature directe

```ts
export function addYears<
	GenericDate extends TheDate | SerializedTheDate,
	GenericYear extends number,
>(
	date: GenericDate,
	year: GenericYear,
): TheDate;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.
- `year` : nombre de années à ajouter. Une valeur négative inverse le sens de l’opération.

## Valeur de retour

Retourne une nouvelle `TheDate`. La date initiale reste inchangée. La forme curifiée fournit le décalage avant la date, ce qui permet son utilisation dans un `pipe`.

Le calcul modifie la composante année en UTC en conservant le jour et l’heure. Si le jour n’existe pas dans le mois obtenu, le dépassement est reporté dans le mois suivant. Les changements de mois et d’année sont pris en compte. Ainsi, l’opération inverse ne retrouve pas toujours la date de départ.

Utilisez une quantité entière pour exprimer un nombre de années. La signature accepte tout `number` et la composante calendaire calculée est convertie en entier.

## Exemples complémentaires

### Reporter un jour inexistant

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/addYears/overflow.ts-->
```

## Voir aussi

- [DChrono.subtractYears](/fr/v1/api/lang/chrono/subtractYears) : effectuer l’opération inverse.
