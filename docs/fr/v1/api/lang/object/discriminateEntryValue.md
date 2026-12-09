---
title: "DObject.discriminateEntryValue - Référence API Object"
description: "DObject.discriminateEntryValue teste la valeur d’une entrée avec un prédicat."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "discriminateEntryKey"
  link: "/fr/v1/api/lang/object/discriminateEntryKey"
next:
  text: "Object"
  link: "/fr/v1/api/lang/object/"
---

# discriminateEntryValue

`DObject.discriminateEntryValue` teste la valeur d’une entrée avec un prédicat. Un prédicat de type permet aussi d’affiner l’entrée et sa clé associée.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/discriminateEntryValue.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function discriminateEntryValue<
	GenericEntry extends readonly [string, unknown],
	GenericPredicateEntryValue extends GenericEntry[1],
>(
	predicate: (value: GenericEntry[1]) => value is GenericPredicateEntryValue,
): (
	entry: GenericEntry,
) => entry is Extract<
	DCommon.CleanObjectEntry<GenericEntry>,
	readonly [string, GenericPredicateEntryValue]
>;
```

### Signature curifiée avec prédicat booléen

```ts
export function discriminateEntryValue<
	GenericEntry extends readonly [string, unknown],
>(
	predicate: (value: GenericEntry[1]) => boolean,
): (
	entry: GenericEntry,
) => boolean;
```

### Signature directe avec prédicat de type

```ts
export function discriminateEntryValue<
	GenericEntry extends readonly [string, unknown],
	GenericPredicateEntryValue extends GenericEntry[1],
>(
	entry: GenericEntry,
	predicate: (value: GenericEntry[1]) => value is GenericPredicateEntryValue,
): entry is Extract<
	DCommon.CleanObjectEntry<GenericEntry>,
	readonly [string, GenericPredicateEntryValue]
>;
```

### Signature directe avec prédicat booléen

```ts
export function discriminateEntryValue<
	GenericEntry extends readonly [string, unknown],
>(
	entry: GenericEntry,
	predicate: (value: GenericEntry[1]) => boolean,
): boolean;
```

## Paramètres

- `entry` : couple en lecture seule dont la clé est une chaîne.
- `predicate` : fonction qui reçoit la valeur et indique si elle correspond au critère.

## Valeur de retour

Retourne le résultat booléen du prédicat. Avec un prédicat de type, TypeScript affine l’entrée aux couples compatibles avec le type de valeur retenu. Un prédicat booléen seul ne fournit pas cet affinement.

## Voir aussi

- [DObject.discriminateEntryKey](/fr/v1/api/lang/object/discriminateEntryKey) : sélectionner une entrée selon sa clé.
