---
title: "DChrono.subtractMinutes - Référence API Chrono"
description: "DChrono.subtractMinutes soustrait un nombre de minutes à une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "addMinutes"
  link: "/fr/v1/api/lang/chrono/addMinutes"
next:
  text: "addSeconds"
  link: "/fr/v1/api/lang/chrono/addSeconds"
---

# subtractMinutes

`DChrono.subtractMinutes` soustrait un nombre de minutes à une date.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/subtractMinutes.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function subtractMinutes<
	GenericDate extends TheDate | SerializedTheDate,
	GenericMinute extends number,
>(
	minute: GenericMinute,
): (
	date: GenericDate,
) => TheDate;
```

### Signature directe

```ts
export function subtractMinutes<
	GenericDate extends TheDate | SerializedTheDate,
	GenericMinute extends number,
>(
	date: GenericDate,
	minute: GenericMinute,
): TheDate;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.
- `minute` : nombre de minutes à soustraire. Une valeur négative inverse le sens de l’opération.

## Valeur de retour

Retourne une nouvelle `TheDate`. La date initiale reste inchangée. La forme curifiée fournit le décalage avant la date, ce qui permet son utilisation dans un `pipe`.

La quantité peut être fractionnaire. Le timestamp obtenu est arrondi à la milliseconde, borné à l’intervalle des dates Chrono et ramené à zéro si le calcul produit `NaN`.

## Voir aussi

- [DChrono.addMinutes](/fr/v1/api/lang/chrono/addMinutes) : effectuer l’opération inverse.
