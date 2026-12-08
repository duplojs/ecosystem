---
title: "DChrono.createTimeOrThrow | crée une durée ou lève une erreur"
description: "DChrono.createTimeOrThrow crée une durée ou lève une erreur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createTime"
  link: "/fr/v1/api/lang/chrono/createTime"
next:
  text: "now"
  link: "/fr/v1/api/lang/chrono/now"
---

# createTimeOrThrow

`DChrono.createTimeOrThrow` utilise les mêmes formes d'entrée validées à l'exécution que [DChrono.createTime](/fr/v1/api/lang/chrono/createTime). Elle retourne directement la durée créée et lève une erreur si la création échoue, au lieu de retourner un `Either`.

Cette forme convient au code qui décide d'interrompre le traitement, par exemple lors de l'initialisation d'une configuration indispensable. Pour une valeur littérale connue, la forme sûre de `DChrono.createTime` permet une création vérifiée par TypeScript. Pour traiter un refus attendu, utilisez le `Either` retourné par `DChrono.createTime`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/createTimeOrThrow.ts-->
```

## Syntaxe

```ts
export function createTimeOrThrow(
	input: number | TheTime | SpoolingTime | SerializedTheTime,
): TheTime;
```

## Paramètres

- `input` : nombre de millisecondes, `TheTime`, chaîne sérialisée ou `SpoolingTime`. L'objet permet aussi d'ajouter des composantes dans différentes unités.

## Valeur de retour

Retourne la `TheTime` créée. Si la validation échoue, lève `CreateTheTimeError`, dont la propriété `input` contient l'entrée fournie.

## Voir aussi

- [DChrono.createTime](/fr/v1/api/lang/chrono/createTime) : créer une durée littérale sûre ou traiter un résultat explicite.
- [DChrono.toTimeValue](/fr/v1/api/lang/chrono/toTimeValue) : lire une durée en millisecondes.
