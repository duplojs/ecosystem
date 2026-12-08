---
title: "DChrono.createDateOrThrow | crée une date ou lève une erreur"
description: "DChrono.createDateOrThrow crée une date ou lève une erreur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createDate"
  link: "/fr/v1/api/lang/chrono/createDate"
next:
  text: "createTime"
  link: "/fr/v1/api/lang/chrono/createTime"
---

# createDateOrThrow

`DChrono.createDateOrThrow` utilise les mêmes formes d'entrée validées à l'exécution que [DChrono.createDate](/fr/v1/api/lang/chrono/createDate). Elle retourne directement la date créée et lève une erreur si la création échoue, au lieu de retourner un `Either`.

Cette forme convient au code qui décide d'interrompre le traitement, par exemple lors de l'initialisation d'une configuration indispensable. Pour une valeur littérale connue, la forme sûre de `DChrono.createDate` permet une création vérifiée par TypeScript. Pour traiter un refus attendu, utilisez le `Either` retourné par `DChrono.createDate`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/createDateOrThrow.ts-->
```

## Syntaxe

```ts
export function createDateOrThrow<
	GenericInput extends TheDate | Date | number | SerializedTheDate,
>(
	input: GenericInput,
): TheDate;

export function createDateOrThrow<
	GenericInput extends SpoolingDate,
>(
	input: GenericInput,
): TheDate;
```

## Paramètres

- `input` : timestamp, `Date` native, `TheDate`, chaîne sérialisée ou `SpoolingDate`. Pour une chaîne ISO, utiliser l'objet `{ value: ... }`. Cet objet accepte aussi des composantes et un fuseau, comme pour `createDate`.

## Valeur de retour

Retourne la `TheDate` créée. Si la création échoue, lève `CreateTheDateError`, dont la propriété `input` contient l'entrée fournie.

## Voir aussi

- [DChrono.createDate](/fr/v1/api/lang/chrono/createDate) : créer une date littérale sûre ou traiter un résultat explicite.
- [DChrono.serialize](/fr/v1/api/lang/chrono/serialize) : sérialiser la date créée.
