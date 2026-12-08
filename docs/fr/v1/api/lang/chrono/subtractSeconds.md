---
title: "DChrono.subtractSeconds | référence API Chrono"
description: "DChrono.subtractSeconds soustrait un nombre de secondes à une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "addSeconds"
  link: "/fr/v1/api/lang/chrono/addSeconds"
next:
  text: "addMilliseconds"
  link: "/fr/v1/api/lang/chrono/addMilliseconds"
---

# subtractSeconds

`DChrono.subtractSeconds` soustrait un nombre de secondes à une date.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/subtractSeconds.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function subtractSeconds<
	GenericDate extends TheDate | SerializedTheDate,
	GenericSecond extends number,
>(
	second: GenericSecond,
): (
	date: GenericDate,
) => TheDate;
```

### Signature directe

```ts
export function subtractSeconds<
	GenericDate extends TheDate | SerializedTheDate,
	GenericSecond extends number,
>(
	date: GenericDate,
	second: GenericSecond,
): TheDate;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.
- `second` : nombre de secondes à soustraire. Une valeur négative inverse le sens de l’opération.

## Valeur de retour

Retourne une nouvelle `TheDate`. La date initiale reste inchangée. La forme curifiée fournit le décalage avant la date, ce qui permet son utilisation dans un `pipe`.

La quantité peut être fractionnaire. Le timestamp obtenu est arrondi à la milliseconde, borné à l’intervalle des dates Chrono et ramené à zéro si le calcul produit `NaN`.

## Voir aussi

- [DChrono.addSeconds](/fr/v1/api/lang/chrono/addSeconds) : effectuer l’opération inverse.
