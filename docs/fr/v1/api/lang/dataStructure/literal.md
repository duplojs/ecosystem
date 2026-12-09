---
title: "DDataStructure.literal - Référence API DataStructure"
description: "DDataStructure.literal décrit une ou plusieurs valeurs précises."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "undefined"
  link: "/fr/v1/api/lang/dataStructure/undefined"
next:
  text: "object"
  link: "/fr/v1/api/lang/dataStructure/object"
---

# literal

`DDataStructure.literal` construit une structure qui décrit une valeur précise ou plusieurs valeurs possibles. Contrairement à `string`, qui accepte toute chaîne, `literal("admin")` accepte uniquement la chaîne `"admin"`. Cette précision est conservée dans le type TypeScript inféré.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/literal.ts-->
```

## Syntaxe

```ts
export function literal<
	const GenericValue extends LiteralValue | DCommon.AnyTuple<LiteralValue>,
	const GenericConstraints extends readonly Constraint<
		GenericValue extends readonly unknown[]
			? GenericValue[number]
			: GenericValue
	>[] = readonly [],
>(
	values: GenericValue,
	constraints?: GenericConstraints,
): GenericValue extends readonly unknown[]
	? UnionStructure<GenericValue[number], GenericConstraints>
	: TypeStructure<
		GenericValue,
		Extract<GenericConstraints, readonly Constraint<GenericValue>[]>
	>;
```

### Type auxiliaire

```ts
export type LiteralValue = string | number | bigint | boolean | undefined | null;
```

## Paramètres

- `values` : valeur à accepter ou tuple non vide de valeurs acceptées. Les valeurs peuvent appartenir à différentes familles de `LiteralValue`.
- `constraints` : contraintes supplémentaires compatibles avec la valeur ou l'union des valeurs. Par défaut, aucune contrainte n'est appliquée.

## Valeur de retour

Retourne une `TypeStructure` pour une valeur unique ou une `UnionStructure` pour un tuple. `StructureValue` extrait le type représenté, éventuellement affiné par les contraintes. Les littéraux numériques restent soumis à la validation des nombres finis.

La méthode `is` vérifie une valeur et agit comme prédicat de type. La méthode `check` retourne un `Right` contenant la valeur validée ou un `Left` contenant une erreur. Si une contrainte est asynchrone, utilisez `asyncCheck` pour attendre le résultat de la validation.

## Voir aussi

- [DDataStructure.string](/fr/v1/api/lang/dataStructure/string) : décrire toute chaîne de caractères.
- [DDataStructure.union](/fr/v1/api/lang/dataStructure/union) : composer des structures alternatives.
