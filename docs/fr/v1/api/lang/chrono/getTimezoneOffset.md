---
title: "DChrono.getTimezoneOffset - Référence API Chrono"
description: "DChrono.getTimezoneOffset calcule le décalage d’un fuseau pour un instant donné."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "formatTime"
  link: "/fr/v1/api/lang/chrono/formatTime"
next:
  text: "applyTimezone"
  link: "/fr/v1/api/lang/chrono/applyTimezone"
---

# getTimezoneOffset

`DChrono.getTimezoneOffset` calcule le décalage d’un fuseau pour un instant donné.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/getTimezoneOffset.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function getTimezoneOffset(
	timeZone: Timezone,
): (
	date: TheDate | SerializedTheDate,
) => number;
```

### Signature directe

```ts
export function getTimezoneOffset(
	date: TheDate | SerializedTheDate,
	timeZone: Timezone,
): number;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.
- `timeZone` : identifiant `Timezone`, par exemple `"Europe/Paris"`, `"America/New_York"` ou `"UTC"`.

## Valeur de retour

Retourne un décalage en millisecondes, positif à l’est d’UTC et négatif à l’ouest, pour une date sans millisecondes. Le résultat dépend de l’instant et des règles du fuseau, notamment des changements d’heure. Le calcul utilise `Intl.DateTimeFormat`, qui doit prendre en charge le fuseau.

## Points d’attention

Le calcul reconstruit les composantes du fuseau à la seconde près avant de soustraire le timestamp complet. Les millisecondes de l’entrée sont donc soustraites du résultat. Par exemple, avec une date à `12:00:00.123` UTC et le fuseau `UTC`, le résultat est `-123`, pas zéro.

## Voir aussi

- [DChrono.applyTimezone](/fr/v1/api/lang/chrono/applyTimezone) : interpréter une heure locale dans un fuseau.
- [DChrono.formatDate](/fr/v1/api/lang/chrono/formatDate) : afficher un instant dans un fuseau choisi.
