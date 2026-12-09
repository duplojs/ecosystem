---
title: "DChrono.createDate - Référence API Chrono"
description: "DChrono.createDate crée une date."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Chrono"
  link: "/fr/v1/api/lang/chrono/"
next:
  text: "createDateOrThrow"
  link: "/fr/v1/api/lang/chrono/createDateOrThrow"
---

# createDate

`DChrono.createDate` construit une `TheDate`, un instant exprimé par un timestamp. Une date connue à la compilation peut être créée directement. Une entrée dynamique utilise un résultat qui permet de traiter son éventuel refus.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/createDate/index.ts-->
```

La première forme retourne directement une date connue à la compilation. La seconde valide un timestamp obtenu à l'exécution et retourne un `Either`.

## Syntaxe

```ts
export function createDate<
	GenericInput extends TheDate | Date | number | SerializedTheDate,
>(
	input: GenericInput,
): MayBeDate;

export function createDate<
	GenericInput extends SpoolingDate,
>(
	input: GenericInput,
): MayBeDate;

export function createDate<
	GenericInput extends SafeDate,
>(
	input: GenericInput & ForbiddenDate<GenericInput>,
	params?: CreateSafeDateParams,
): TheDate;
```

### Types auxiliaires

```ts
type MayBeDate = (
	| DEither.Right<"date-created", TheDate>
	| DEither.Left<"date-created-error", null>;
);

type SerializedTheDate = `date${number}${"-" | "+"}`;

interface SpoolingDate {
	value: TheDate | string | Date | number;
	timezone?: Timezone;
	year?: number;
	month?: number;
	day?: number;
	hour?: number;
	minute?: number;
	second?: number;
	millisecond?: number;
}

interface CreateSafeDateParams {
	hour?: Hour;
	minute?: Minute;
	second?: Second;
	millisecond?: Millisecond;
}
```

`SafeDate` désigne une chaîne dont le format et les composantes sont acceptés par le typage. `ForbiddenDate` vérifie notamment l'année et les années bissextiles. Ces deux types internes sont conservés dans la signature pour montrer les contraintes appliquées au littéral.

## Paramètres

- `input` : date littérale sûre, timestamp en millisecondes, `Date` native, `TheDate`, chaîne sérialisée ou objet `SpoolingDate`. Pour une chaîne ISO dynamique, utiliser `{ value: input }`.
- `params` : pour la forme littérale uniquement, composantes UTC facultatives `hour`, `minute`, `second` et `millisecond`, fournies sous forme de chaînes à deux chiffres, ou trois pour les millisecondes.

Un littéral de forme `YYYY-MM-DD` doit avoir un mois et un jour valides. Le typage vérifie aussi notamment les années bissextiles et la plage d'années de -271820 à 275759. Une simple `string` ne fournit pas cette garantie. Les valeurs de `params` sont elles aussi limitées par leurs types.

Avec un `SpoolingDate`, `value` fournit la date de départ et les autres propriétés remplacent ses composantes. `month` suit l'indexation des mois de JavaScript, de `0` pour janvier à `11` pour décembre. L'implémentation ignore toutefois les remplacements égaux à `0`, y compris `month: 0`. Les remplacements autres que `year` utilisent le fuseau local de l'environnement. `timezone`, s'il est fourni, interprète ensuite les composantes obtenues dans ce fuseau.

Les types horaires de `CreateSafeDateParams` acceptent des chaînes de `"00"` à `"23"` pour l'heure, de `"00"` à `"59"` pour les minutes et secondes, et de `"000"` à `"999"` pour les millisecondes. Les composantes absentes valent zéro et la date est interprétée en UTC.

## Valeur de retour

La forme littérale sûre retourne directement `TheDate`. Les autres surcharges déclarent `MayBeDate` : un `Right<"date-created", TheDate>` en cas de succès ou un `Left<"date-created-error", null>` si l'entrée ou le timestamp est refusé. Un fuseau invalide peut également produire un `Left`.

## Exemples complémentaires

### Construire une date littérale vérifiée par TypeScript

<div class="chrono-create-date-compact-errors">

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/createDate/safe.ts-->
```

</div>

### Lire les deux issues de la validation

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/createDate/dynamic.ts-->
```

### Construire une date à partir de composantes numériques

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/createDate/timezone.ts-->
```

### Interpréter une heure dans un fuseau

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/createDate/local.ts-->
```

### Restaurer une date sérialisée

```ts twoslash
<!--@include: @/examples/v1/api/lang/chrono/createDate/serialized.ts-->
```

## Voir aussi

- [DChrono.createDateOrThrow](/fr/v1/api/lang/chrono/createDateOrThrow) : obtenir une date ou lever une erreur.
- [DChrono.applyTimezone](/fr/v1/api/lang/chrono/applyTimezone) : interpréter une date existante dans un fuseau.
- [DChrono.serialize](/fr/v1/api/lang/chrono/serialize) : sérialiser une date pour la transporter.

<style>
.chrono-create-date-compact-errors .twoslash .twoslash-error-line {
	display: none;
}
</style>
