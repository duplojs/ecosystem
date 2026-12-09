---
title: "DContainer.createMap | associer des clés à des valeurs"
description: "DContainer.createMap permet de associer des clés à des valeurs."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createCell"
  link: "/fr/v1/api/lang/container/createCell"
next:
  text: "createSet"
  link: "/fr/v1/api/lang/container/createSet"
---

# createMap

`DContainer.createMap` conserve des associations entre clés uniques et valeurs. Elle convient notamment à un index consulté et mis à jour par identifiant. Le conteneur est mutable et itérable.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/container/createMap/index.ts-->
```

## Syntaxe

```ts
export function createMap<
	GenericKey extends unknown = unknown,
	GenericValue extends unknown = unknown,
>(
	entries?: Iterable<readonly [GenericKey, GenericValue]>,
): Map<GenericKey, GenericValue>;
```

## Paramètres

- `entries` : itérable facultatif de paires `[clé, valeur]`. Sans argument, la collection est vide. Une clé répétée conserve sa position et reçoit la dernière valeur fournie.

## Valeur de retour

Retourne une `Map<K, V>` mutable. Les types des clés et des valeurs sont inférés depuis les entrées ou définis par les génériques. Sans entrées ni génériques, ils valent `unknown`.

Un conteneur peut être initialisé à partir d’un autre conteneur itérable. La nouvelle collection est indépendante, mais les clés et valeurs objets restent partagées par référence.

## Manipuler les associations

- `size` donne le nombre d’associations.
- `set(key, value)` ajoute ou remplace une association et son type de retour est `void`.
- `get(key)` retourne la valeur ou `undefined` si la clé est absente. Si `undefined` est une valeur autorisée, `has(key)` distingue une clé présente d’une clé absente.
- `has(key)` indique si la clé existe. `delete(key)` la supprime et retourne `true` si elle était présente, sinon `false`.

Le parcours produit des paires dans l’ordre d’insertion. Les clés et les valeurs suivent l’égalité de la `Map` native, notamment l’identité pour les objets. Après suppression, une clé réinsérée prend la dernière position.

L’implémentation utilise une `Map` native mais expose un contrat réduit, marqué comme conteneur DuploJS. Les méthodes `clear`, `forEach`, `keys`, `values` et `entries` ne sont pas exposées. `set` n’est pas chaînable dans ce contrat. `ReadonlyMap<K, V>` retire les opérations d’écriture du type sans copier ni figer la collection. Les mutations restent visibles à travers cette vue.

## Exemple complémentaire

### Distinguer une valeur absente de `undefined`

```ts twoslash
<!--@include: @/examples/v1/api/lang/container/createMap/undefined.ts-->
```

## Voir aussi

- [DContainer.createSet](/fr/v1/api/lang/container/createSet) : conserver des valeurs uniques.
