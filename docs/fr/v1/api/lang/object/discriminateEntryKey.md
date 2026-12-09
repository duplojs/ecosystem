---
title: "DObject.discriminateEntryKey - Référence API Object"
description: "DObject.discriminateEntryKey teste la clé d’une entrée avec un prédicat."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "fromEntries"
  link: "/fr/v1/api/lang/object/fromEntries"
next:
  text: "discriminateEntryValue"
  link: "/fr/v1/api/lang/object/discriminateEntryValue"
---

# discriminateEntryKey

`DObject.discriminateEntryKey` teste la clé d’une entrée avec un prédicat. Un prédicat de type permet aussi d’affiner l’entrée et sa valeur associée.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/discriminateEntryKey.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function discriminateEntryKey<
	GenericEntry extends readonly [string, unknown],
	GenericPredicateEntryKey extends GenericEntry[0],
>(
	predicate: (key: GenericEntry[0]) => key is GenericPredicateEntryKey,
): (
	entry: GenericEntry,
) => entry is Extract<
	DCommon.CleanObjectEntry<GenericEntry>,
	readonly [GenericPredicateEntryKey, unknown]
>;
```

### Signature curifiée avec prédicat booléen

```ts
export function discriminateEntryKey<
	GenericEntry extends readonly [string, unknown],
>(
	predicate: (key: GenericEntry[0]) => boolean,
): (
	entry: GenericEntry,
) => boolean;
```

### Signature directe avec prédicat de type

```ts
export function discriminateEntryKey<
	GenericEntry extends readonly [string, unknown],
	GenericPredicateEntryKey extends GenericEntry[0],
>(
	entry: GenericEntry,
	predicate: (key: GenericEntry[0]) => key is GenericPredicateEntryKey,
): entry is Extract<
	DCommon.CleanObjectEntry<GenericEntry>,
	readonly [GenericPredicateEntryKey, unknown]
>;
```

### Signature directe avec prédicat booléen

```ts
export function discriminateEntryKey<
	GenericEntry extends readonly [string, unknown],
>(
	entry: GenericEntry,
	predicate: (key: GenericEntry[0]) => boolean,
): boolean;
```

## Paramètres

- `entry` : couple en lecture seule dont la clé est une chaîne.
- `predicate` : fonction qui reçoit la clé et indique si elle correspond au critère.

## Valeur de retour

Retourne le résultat booléen du prédicat. Avec un prédicat de type, TypeScript affine l’entrée aux couples compatibles avec le type de clé retenu. Un prédicat booléen seul ne fournit pas cet affinement.

## Voir aussi

- [DObject.discriminateEntryValue](/fr/v1/api/lang/object/discriminateEntryValue) : sélectionner une entrée selon sa valeur.
