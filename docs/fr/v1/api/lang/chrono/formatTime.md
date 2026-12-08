---
title: "DChrono.formatTime | référence API Chrono"
description: "DChrono.formatTime formate une durée à partir de ses composantes."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "formatDate"
  link: "/fr/v1/api/lang/chrono/formatDate"
next:
  text: "getTimezoneOffset"
  link: "/fr/v1/api/lang/chrono/getTimezoneOffset"
---

# formatTime

`DChrono.formatTime` formate une durée à partir de ses composantes.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/formatTime.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function formatTime<
	GenericTime extends TheTime | SerializedTheTime,
	GenericFormat extends string,
>(
	formatString: GenericFormat,
): (
	time: GenericTime,
) => string;
```

### Signature directe

```ts
export function formatTime<
	GenericTime extends TheTime | SerializedTheTime,
	GenericFormat extends string,
>(
	time: GenericTime,
	formatString: GenericFormat,
): string;
```

## Paramètres

- `time` : durée Chrono ou chaîne de durée sérialisée valide.
- `formatString` : texte contenant les jetons à remplacer.

## Valeur de retour

Retourne une chaîne dont les jetons `WW`, `DD`, `HH`, `mm`, `ss` et `SSS` désignent respectivement les semaines, jours, heures, minutes, secondes et millisecondes. Chaque composante est calculée après retrait des unités supérieures, même si leurs jetons sont absents. Les semaines, jours, heures, minutes et secondes ont au moins deux chiffres, les millisecondes au moins trois. Une durée négative ajoute `-` au début du résultat. Le reste du texte est conservé.

## Voir aussi

- [DChrono.computeTime](/fr/v1/api/lang/chrono/computeTime) : exprimer une durée dans une autre unité.
- [DChrono.toTimeValue](/fr/v1/api/lang/chrono/toTimeValue) : lire une durée en millisecondes.
