---
title: "DChrono.eachDate | référence API Chrono"
description: "`DChrono.eachDate` produit une suite de dates entre deux bornes."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "betweenThanOrEqualTime"
  link: "/fr/v1/api/lang/chrono/betweenThanOrEqualTime"
next:
  text: "closestTo"
  link: "/fr/v1/api/lang/chrono/closestTo"
---

# eachDate

`DChrono.eachDate` produit une suite de dates entre deux bornes.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/eachDate/index.ts-->
```

## Syntaxe

```ts
export function eachDate(
	range: {
		start: TheDate | SerializedTheDate;
		end: TheDate | SerializedTheDate;
	},
	unit?: Unit,
): Generator<TheDate, unknown, unknown>;
```

`Unit` vaut `"year"`, `"month"`, `"day"`, `"hour"`, `"minute"`, `"second"` ou `"millisecond"`.

## Paramètres

- `range` : bornes `start` et `end`, chacune sous forme de `TheDate` ou de date sérialisée valide.
- `unit` : unité ajoutée à chaque étape, `"day"` par défaut. Le pas est toujours d’une unité.

## Valeur de retour

Retourne un générateur de `TheDate`, consommable par exemple avec `DArray.from`. La première valeur est toujours `start`. Le parcours avance si `end` est postérieure ou égale à `start`, sinon il recule. La borne `end` est incluse uniquement si une étape l’atteint exactement. Si les deux bornes sont égales, seule `start` est produite.

Les mois et les années avancent selon les opérations calendaires UTC de JavaScript. En fin de mois ou lors d’une année bissextile, le jour peut donc déborder dans le mois suivant.

## Exemples complémentaires

### Parcourir des mois puis revenir en arrière

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/eachDate/configurations.ts-->
```


## Voir aussi

- [DChrono.addMonths](/fr/v1/api/lang/chrono/addMonths) : déplacer une date d’un nombre de mois.
- [DChrono.toDateISOString](/fr/v1/api/lang/chrono/toDateISOString) : afficher les dates obtenues en UTC.
