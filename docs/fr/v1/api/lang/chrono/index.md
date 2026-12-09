---
title: "Chrono - Référence API de Lang"
description: "Représenter, calculer et présenter les dates et les durées avec DChrono."
outline: [2, 3]
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "Lang"
  link: "/fr/v1/api/lang/"
next:
  text: "createDate"
  link: "/fr/v1/api/lang/chrono/createDate"
---

# Chrono

`DChrono` facilite la manipulation des dates et des durées. Il fournit deux types, `TheDate` et `TheTime`, ainsi que des fonctions pour les créer, les comparer, les transformer et les afficher.

## Comprendre les valeurs temporelles

`TheDate` est une date immuable construite avec un timestamp valide. Contrairement à une `Date` JavaScript, elle ne conserve pas une valeur `Invalid Date` après sa création. Elle hérite de `Date`, ce qui permet de la passer aux outils qui attendent une date JavaScript. Si nécessaire, `toNative` permet aussi d’obtenir une `Date` native distincte.

`TheTime` représente une durée, comme deux heures ou trois jours. Sa valeur est exprimée en millisecondes et peut être négative. Elle ne représente pas une heure de la journée.

Une `TheDate` utilise un timestamp Unix, c’est-à-dire un nombre de millisecondes depuis le 1er janvier 1970 à minuit UTC. Une valeur négative représente une date antérieure. La date ne conserve pas de fuseau horaire. Les calculs et les lectures utilisent UTC par défaut, puis un fuseau peut être choisi pour lire ou afficher la date dans une heure locale.

Il faut donc faire attention à l’origine d’une heure : midi UTC ne correspond pas nécessairement à midi en France. Lorsqu’une heure vient d’un fuseau local, il faut en tenir compte pour obtenir la date correspondante. `applyTimezone` sert à effectuer cette conversion. Lire ou afficher une date dans un fuseau ne modifie pas sa valeur.

Pour transporter une date ou une durée, Chrono les convertit en chaînes commençant respectivement par `date` et `time`. Ces formats conservent leur valeur en millisecondes et permettent de les distinguer d’un simple nombre. De nombreuses fonctions Chrono acceptent aussi bien ces chaînes que les objets `TheDate` et `TheTime`. Une valeur reçue sous forme sérialisée peut ainsi continuer à être manipulée sans conversion préalable dans le code appelant.

## Comment faire les imports ?

Le sous-export donne accès aux fonctions du domaine et facilite le tree shaking. Le package principal expose aussi les namespaces `DChrono` et `C`.

```ts
import * as DChrono from "@duplojs/lang/chrono";
import { DChrono } from "@duplojs/lang";
import { C } from "@duplojs/lang";
```

Ces imports sont des alternatives. Le nom du namespace importé peut être adapté dans chaque cas.

## Créer des dates et des durées

### [createDate](/fr/v1/api/lang/chrono/createDate)

Construit une date depuis une valeur sûre ou représente la validation d’une entrée runtime avec un Either.

### [createDateOrThrow](/fr/v1/api/lang/chrono/createDateOrThrow)

Construit une TheDate depuis les entrées acceptées et lève une erreur si la création échoue.

### [createTime](/fr/v1/api/lang/chrono/createTime)

Construit une TheTime depuis une durée sûre ou représente la validation d’une entrée runtime avec un Either.

### [createTimeOrThrow](/fr/v1/api/lang/chrono/createTimeOrThrow)

Construit une TheTime depuis les entrées acceptées et lève une erreur si la création échoue.

### [now](/fr/v1/api/lang/chrono/now)

Crée une TheDate représentant la date et l’heure courantes.

### [today](/fr/v1/api/lang/chrono/today)

Crée une TheDate correspondant au début du jour courant en UTC.

### [tomorrow](/fr/v1/api/lang/chrono/tomorrow)

Crée une TheDate située 24 heures après l’instant courant.

### [yesterday](/fr/v1/api/lang/chrono/yesterday)

Crée une TheDate située 24 heures avant l’instant courant.

## Vérifier et préparer les valeurs

### [isDate](/fr/v1/api/lang/chrono/isDate)

Identifie si une valeur est une instance de TheDate et réduit son type.

### [isTime](/fr/v1/api/lang/chrono/isTime)

Identifie si une valeur est une instance de TheTime et réduit son type.

## Convertir, sérialiser et formater

### [serialize](/fr/v1/api/lang/chrono/serialize)

Convertit une TheDate ou une TheTime en chaîne sérialisée.

### [isSerializedTheDate](/fr/v1/api/lang/chrono/isSerializedTheDate)

Vérifie qu’une chaîne respecte le format sérialisé sûr d’une TheDate.

### [isSerializedTheTime](/fr/v1/api/lang/chrono/isSerializedTheTime)

Vérifie qu’une chaîne respecte le format sérialisé sûr d’une TheTime.

### [toTimestamp](/fr/v1/api/lang/chrono/toTimestamp)

Lit le timestamp en millisecondes d’une TheDate ou d’une chaîne sérialisée.

### [toTimeValue](/fr/v1/api/lang/chrono/toTimeValue)

Lit la valeur en millisecondes d’une TheTime ou d’une chaîne sérialisée.

### [toNative](/fr/v1/api/lang/chrono/toNative)

Convertit une TheDate en Date native ou une TheTime en nombre de millisecondes.

### [toDateISOString](/fr/v1/api/lang/chrono/toDateISOString)

Convertit une date en chaîne ISO UTC.

### [computeTime](/fr/v1/api/lang/chrono/computeTime)

Exprime une durée Chrono dans l’unité demandée, sous forme de nombre.

### [formatDate](/fr/v1/api/lang/chrono/formatDate)

Formate une date avec des jetons et un fuseau horaire.

### [formatTime](/fr/v1/api/lang/chrono/formatTime)

Formate une durée TheTime avec des jetons de semaines, jours, heures, minutes, secondes et millisecondes.

## Utiliser les fuseaux horaires

### [getTimezoneOffset](/fr/v1/api/lang/chrono/getTimezoneOffset)

Calcule en millisecondes le décalage d’un fuseau pour un instant donné.

### [applyTimezone](/fr/v1/api/lang/chrono/applyTimezone)

Interprète les composantes UTC d’une date comme une heure locale dans le fuseau donné et retourne la date correspondante.

## Lire les composantes et les bornes calendaires

### [getYear](/fr/v1/api/lang/chrono/getYear)

Lit l’année d’une date en UTC ou dans un fuseau horaire donné.

### [getMonth](/fr/v1/api/lang/chrono/getMonth)

Lit le mois d’une date, de 1 à 12, en UTC ou dans un fuseau donné.

### [getDayOfMonth](/fr/v1/api/lang/chrono/getDayOfMonth)

Lit le jour du mois d’une date en UTC ou dans un fuseau horaire donné.

### [getDayOfWeek](/fr/v1/api/lang/chrono/getDayOfWeek)

Lit le jour de la semaine d’une date, de 0 pour dimanche à 6 pour samedi.

### [getDayOfYear](/fr/v1/api/lang/chrono/getDayOfYear)

Lit le numéro du jour dans l’année, en tenant compte du fuseau choisi.

### [getWeekOfYear](/fr/v1/api/lang/chrono/getWeekOfYear)

Lit le numéro ISO de la semaine d’une date, en tenant compte du fuseau choisi.

### [getHour](/fr/v1/api/lang/chrono/getHour)

Lit l’heure d’une date en UTC ou dans un fuseau horaire donné.

### [getMinute](/fr/v1/api/lang/chrono/getMinute)

Lit les minutes d’une date en UTC ou dans un fuseau horaire donné.

### [getSecond](/fr/v1/api/lang/chrono/getSecond)

Lit les secondes d’une date en UTC ou dans un fuseau horaire donné.

### [getMilliseconds](/fr/v1/api/lang/chrono/getMilliseconds)

Lit les millisecondes d’une date en UTC.

### [getFirstDayOfWeek](/fr/v1/api/lang/chrono/getFirstDayOfWeek)

Retourne le lundi de la semaine à minuit UTC.

### [getLastDayOfWeek](/fr/v1/api/lang/chrono/getLastDayOfWeek)

Retourne le dimanche de la semaine à 23:59:59.999 UTC.

### [getFirstDayOfMonth](/fr/v1/api/lang/chrono/getFirstDayOfMonth)

Retourne le premier jour du mois à minuit UTC.

### [getLastDayOfMonth](/fr/v1/api/lang/chrono/getLastDayOfMonth)

Retourne le dernier jour du mois à 23:59:59.999 UTC.

### [round](/fr/v1/api/lang/chrono/round)

Ramène une date au début de l’unité UTC demandée.

## Calculer avec des dates et des durées

### [addTime](/fr/v1/api/lang/chrono/addTime)

Ajoute une durée à une date ou à une autre durée en conservant la nature de l’entrée.

### [subtractTime](/fr/v1/api/lang/chrono/subtractTime)

Soustrait une durée à une date ou à une autre durée en conservant la nature de l’entrée.

### [getDifference](/fr/v1/api/lang/chrono/getDifference)

Calcule la durée signée séparant une date d’une date de référence.

### [addYears](/fr/v1/api/lang/chrono/addYears)

Ajoute un nombre d’années à une date en UTC.

### [subtractYears](/fr/v1/api/lang/chrono/subtractYears)

Soustrait un nombre d’années à une date en UTC.

### [addMonths](/fr/v1/api/lang/chrono/addMonths)

Ajoute un nombre de mois à une date en UTC.

### [subtractMonths](/fr/v1/api/lang/chrono/subtractMonths)

Soustrait un nombre de mois à une date en UTC.

### [addWeeks](/fr/v1/api/lang/chrono/addWeeks)

Ajoute un nombre de semaines à une date.

### [subtractWeeks](/fr/v1/api/lang/chrono/subtractWeeks)

Soustrait un nombre de semaines à une date.

### [addDays](/fr/v1/api/lang/chrono/addDays)

Ajoute un nombre de jours à une date.

### [subtractDays](/fr/v1/api/lang/chrono/subtractDays)

Soustrait un nombre de jours à une date.

### [addHours](/fr/v1/api/lang/chrono/addHours)

Ajoute un nombre d’heures à une date.

### [subtractHours](/fr/v1/api/lang/chrono/subtractHours)

Soustrait un nombre d’heures à une date.

### [addMinutes](/fr/v1/api/lang/chrono/addMinutes)

Ajoute un nombre de minutes à une date.

### [subtractMinutes](/fr/v1/api/lang/chrono/subtractMinutes)

Soustrait un nombre de minutes à une date.

### [addSeconds](/fr/v1/api/lang/chrono/addSeconds)

Ajoute un nombre de secondes à une date.

### [subtractSeconds](/fr/v1/api/lang/chrono/subtractSeconds)

Soustrait un nombre de secondes à une date.

### [addMilliseconds](/fr/v1/api/lang/chrono/addMilliseconds)

Ajoute un nombre de millisecondes à une date.

### [subtractMilliseconds](/fr/v1/api/lang/chrono/subtractMilliseconds)

Soustrait un nombre de millisecondes à une date.

## Comparer des dates et des durées

### [equalDate](/fr/v1/api/lang/chrono/equalDate)

Vérifie l’égalité de deux dates par leur timestamp.

### [greaterThanDate](/fr/v1/api/lang/chrono/greaterThanDate)

Compare deux dates avec une relation strictement supérieure.

### [greaterThanOrEqualDate](/fr/v1/api/lang/chrono/greaterThanOrEqualDate)

Compare deux dates avec une relation supérieure ou égale.

### [lessThanDate](/fr/v1/api/lang/chrono/lessThanDate)

Compare deux dates avec une relation strictement inférieure.

### [lessThanOrEqualDate](/fr/v1/api/lang/chrono/lessThanOrEqualDate)

Compare deux dates avec une relation inférieure ou égale.

### [betweenThanDate](/fr/v1/api/lang/chrono/betweenThanDate)

Vérifie qu’une date est strictement comprise entre deux bornes.

### [betweenThanOrEqualDate](/fr/v1/api/lang/chrono/betweenThanOrEqualDate)

Vérifie qu’une date est comprise entre deux bornes inclusives.

### [equalTime](/fr/v1/api/lang/chrono/equalTime)

Vérifie l’égalité de deux durées par leur valeur en millisecondes.

### [greaterThanTime](/fr/v1/api/lang/chrono/greaterThanTime)

Compare deux durées avec une relation strictement supérieure.

### [greaterThanOrEqualTime](/fr/v1/api/lang/chrono/greaterThanOrEqualTime)

Compare deux durées avec une relation supérieure ou égale.

### [lessThanTime](/fr/v1/api/lang/chrono/lessThanTime)

Compare deux durées avec une relation strictement inférieure.

### [lessThanOrEqualTime](/fr/v1/api/lang/chrono/lessThanOrEqualTime)

Compare deux durées avec une relation inférieure ou égale.

### [betweenThanTime](/fr/v1/api/lang/chrono/betweenThanTime)

Vérifie qu’une durée est strictement comprise entre deux bornes.

### [betweenThanOrEqualTime](/fr/v1/api/lang/chrono/betweenThanOrEqualTime)

Vérifie qu’une durée est comprise entre deux bornes inclusives.

## Parcourir et organiser des collections

### [eachDate](/fr/v1/api/lang/chrono/eachDate)

Parcourt une plage de dates selon une unité, dans l’ordre croissant ou décroissant.

### [closestTo](/fr/v1/api/lang/chrono/closestTo)

Recherche dans une collection la date la plus proche d’une date cible.

### [minDate](/fr/v1/api/lang/chrono/minDate)

Retourne la date la plus éloignée dans le passé parmi plusieurs dates.

### [maxDate](/fr/v1/api/lang/chrono/maxDate)

Retourne la date la plus éloignée dans le futur parmi plusieurs dates.

### [sortDates](/fr/v1/api/lang/chrono/sortDates)

Trie des dates par ordre croissant ou décroissant.

### [minTime](/fr/v1/api/lang/chrono/minTime)

Retourne la durée de valeur minimale parmi plusieurs durées.

### [maxTime](/fr/v1/api/lang/chrono/maxTime)

Retourne la durée de valeur maximale parmi plusieurs durées.

### [sortTimes](/fr/v1/api/lang/chrono/sortTimes)

Trie des durées par ordre croissant ou décroissant.
