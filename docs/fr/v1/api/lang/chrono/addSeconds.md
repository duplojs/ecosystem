---
title: "DChrono.addSeconds - Référence API Chrono"
description: "DChrono.addSeconds ajoute un nombre de secondes à une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "subtractMinutes"
  link: "/fr/v1/api/lang/chrono/subtractMinutes"
next:
  text: "subtractSeconds"
  link: "/fr/v1/api/lang/chrono/subtractSeconds"
---

# addSeconds

`DChrono.addSeconds` ajoute un nombre de secondes à une date.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/addSeconds.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function addSeconds<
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
export function addSeconds<
	GenericDate extends TheDate | SerializedTheDate,
	GenericSecond extends number,
>(
	date: GenericDate,
	second: GenericSecond,
): TheDate;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.
- `second` : nombre de secondes à ajouter. Une valeur négative inverse le sens de l’opération.

## Valeur de retour

Retourne une nouvelle `TheDate`. La date initiale reste inchangée. La forme curifiée fournit le décalage avant la date, ce qui permet son utilisation dans un `pipe`.

La quantité peut être fractionnaire. Le timestamp obtenu est arrondi à la milliseconde, borné à l’intervalle des dates Chrono et ramené à zéro si le calcul produit `NaN`.

## Voir aussi

- [DChrono.subtractSeconds](/fr/v1/api/lang/chrono/subtractSeconds) : effectuer l’opération inverse.
