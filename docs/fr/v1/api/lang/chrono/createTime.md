---
title: "DChrono.createTime - Référence API Chrono"
description: "DChrono.createTime crée une durée."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createDateOrThrow"
  link: "/fr/v1/api/lang/chrono/createDateOrThrow"
next:
  text: "createTimeOrThrow"
  link: "/fr/v1/api/lang/chrono/createTimeOrThrow"
---

# createTime

`DChrono.createTime` construit une `TheTime`, une durée exprimée en millisecondes. Une valeur littérale associée à une unité peut être créée directement. Une valeur dynamique passe par une validation dont le résultat peut être traité.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/createTime/index.ts-->
```

## Syntaxe

```ts
export function createTime<
	GenericInput extends number,
	GenericUnit extends ChronoCreateTimeUnit = "millisecond",
>(
	input: GenericInput & ForbiddenTime<GenericInput, GenericUnit>,
	unit: GenericUnit,
): TheTime;

export function createTime<
	GenericInput extends number | TheTime | SpoolingTime | SerializedTheTime,
>(
	input: GenericInput,
): MayBeTime;
```

### Types auxiliaires

```ts
type MayBeTime =
	| DEither.Right<"time-created", TheTime>
	| DEither.Left<"time-created-error", null>;

type SerializedTheTime = `time${number}${"+" | "-"}`;

type ChronoCreateTimeUnit =
	| "week" | "day" | "hour" | "minute" | "second" | "millisecond";

interface SpoolingTime {
	value?: string | number | TheTime;
	week?: number;
	day?: number;
	hour?: number;
	minute?: number;
	second?: number;
	millisecond?: number;
}
```

`ForbiddenTime` est un type interne qui vérifie la valeur littérale et ses bornes selon l'unité.

## Paramètres

- `input` : nombre, `TheTime`, chaîne sérialisée ou objet `SpoolingTime`. Sans unité, un nombre représente des millisecondes.
- `unit` : unité explicite de la forme sûre, parmi `week`, `day`, `hour`, `minute`, `second` et `millisecond`.

Avec une unité, le typage demande une valeur numérique littérale et vérifie les bornes correspondant à cette unité. Il faut une unité précise pour bénéficier de cette vérification. Pour un `number` dynamique, utiliser la forme sans unité ou construire un objet `SpoolingTime` dont les composantes sont exprimées dans les unités souhaitées.

Un `SpoolingTime` accepte une `value` numérique en millisecondes, une `TheTime`, une chaîne sérialisée ou une chaîne horaire comme `01:30:00`. Ses propriétés `week`, `day`, `hour`, `minute`, `second` et `millisecond` ajoutent des durées à cette valeur. Une valeur de départ valide est nécessaire, même si `value` est facultative dans le type.

## Valeur de retour

La forme littérale avec unité retourne directement `TheTime`. La forme à un argument déclare `MayBeTime` : un `Right<"time-created", TheTime>` en cas de succès ou un `Left<"time-created-error", null>` lorsque la durée est refusée. La validation numérique exige un entier strictement compris entre les bornes des entiers sûrs JavaScript.

## Points d'attention

Dans l'implémentation actuelle, une `TheTime` passée directement est retournée telle quelle, malgré le type de retour `MayBeTime` déclaré. Pour obtenir un résultat conforme à ce type, utiliser `{ value: uneTheTime }`.

## Exemples complémentaires

### Vérifier une durée littérale avec son unité

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/createTime/safe.ts-->
```

### Lire les deux issues de la validation

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/createTime/dynamic.ts-->
```

### Combiner des composantes ou lire une durée sérialisée

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/createTime/components.ts-->
```

## Voir aussi

- [DChrono.createTimeOrThrow](/fr/v1/api/lang/chrono/createTimeOrThrow) : obtenir une durée ou lever une erreur.
- [DChrono.serialize](/fr/v1/api/lang/chrono/serialize) : sérialiser une durée pour la transporter.
- [DChrono.computeTime](/fr/v1/api/lang/chrono/computeTime) : convertir une durée dans une unité.
