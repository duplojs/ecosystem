---
title: "DChrono.applyTimezone | référence API Chrono"
description: "DChrono.applyTimezone interprète les composantes UTC d’une date comme une heure locale dans un fuseau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "getTimezoneOffset"
  link: "/fr/v1/api/lang/chrono/getTimezoneOffset"
next:
  text: "getYear"
  link: "/fr/v1/api/lang/chrono/getYear"
---

# applyTimezone

`DChrono.applyTimezone` interprète les composantes UTC d’une date comme une heure locale dans un fuseau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/applyTimezone.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function applyTimezone(
	timeZone: Timezone,
): (
	date: TheDate | SerializedTheDate,
) => TheDate;
```

### Signature directe

```ts
export function applyTimezone(
	date: TheDate | SerializedTheDate,
	timeZone: Timezone,
): TheDate;
```

## Paramètres

- `date` : date Chrono ou chaîne de date sérialisée valide, dont les composantes UTC représentent l’heure locale à interpréter.
- `timeZone` : identifiant `Timezone` pris en charge par l’environnement, par exemple `"Europe/Paris"` ou `"UTC"`.

## Valeur de retour

Retourne une nouvelle `TheDate` dont le timestamp est celui de l’entrée moins le résultat de `getTimezoneOffset` calculé sur cette entrée. En dehors des transitions, cela convertit les composantes locales en instant UTC. L’opération modifie l’instant. Pour afficher un instant existant dans un fuseau sans le modifier, utiliser `formatDate` ou les fonctions de lecture.

## Points d’attention

Le décalage est évalué une seule fois sur l’instant d’entrée. Autour d’un changement d’heure, le résultat ne résout pas nécessairement les heures locales inexistantes ou ambiguës. Les millisecondes influencent également le décalage calculé par `getTimezoneOffset`.

## Voir aussi

- [DChrono.getTimezoneOffset](/fr/v1/api/lang/chrono/getTimezoneOffset) : calculer le décalage utilisé pour la conversion.
- [DChrono.formatDate](/fr/v1/api/lang/chrono/formatDate) : afficher un instant dans un fuseau choisi.
- [DChrono.toDateISOString](/fr/v1/api/lang/chrono/toDateISOString) : obtenir une chaîne ISO UTC.
