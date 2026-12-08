---
title: "DChrono.formatDate | référence API Chrono"
description: "DChrono.formatDate formate une date dans un fuseau horaire avec les jetons pris en charge."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "computeTime"
  link: "/fr/v1/api/lang/chrono/computeTime"
next:
  text: "formatTime"
  link: "/fr/v1/api/lang/chrono/formatTime"
---

# formatDate

`DChrono.formatDate` formate une date dans un fuseau horaire avec les jetons pris en charge.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/formatDate.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function formatDate<
	GenericDate extends TheDate | SerializedTheDate,
	GenericFormat extends string,
	GenericTimezone extends Timezone,
>(
	formatString: GenericFormat,
	timezone: GenericTimezone,
): (
	date: GenericDate,
) => string;
```

### Signature directe

```ts
export function formatDate<
	GenericDate extends TheDate | SerializedTheDate,
	GenericFormat extends string,
	GenericTimezone extends Timezone,
>(
	date: GenericDate,
	formatString: GenericFormat,
	timezone: GenericTimezone,
): string;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide.
- `formatString` : texte contenant les jetons à remplacer.
- `timezone` : identifiant du fuseau `Timezone`, par exemple `"UTC"` ou `"Europe/Paris"`.

## Valeur de retour

Retourne une chaîne représentant le même instant dans le fuseau choisi. Les jetons sont `YYYY` et `YY` pour l’année, `MM` pour le mois, `DD` pour le jour, `HH` pour l’heure, `mm` pour les minutes, `ss` pour les secondes, `SSS` pour les millisecondes et `ZZ` pour l’identifiant du fuseau. Le reste du texte est conservé. `SSS` n’ajoute pas de zéros initiaux. Le formatage repose sur `Intl.DateTimeFormat` et le fuseau doit être pris en charge par l’environnement.

## Voir aussi

- [DChrono.toDateISOString](/fr/v1/api/lang/chrono/toDateISOString) : obtenir une chaîne ISO UTC.
- [DChrono.applyTimezone](/fr/v1/api/lang/chrono/applyTimezone) : interpréter une heure locale dans un fuseau.
