---
title: "DContainer.createSet | conserver des valeurs uniques"
description: "DContainer.createSet permet de conserver des valeurs uniques."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createMap"
  link: "/fr/v1/api/lang/container/createMap"
next:
  text: "createStack"
  link: "/fr/v1/api/lang/container/createStack"
---

# createSet

`DContainer.createSet` conserve des valeurs uniques et permet de vérifier rapidement leur présence. Utilisez-le par exemple pour suivre les identifiants déjà traités. Le conteneur est mutable et itérable.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/container/createSet.ts-->
```

## Syntaxe

```ts
export function createSet<
	GenericValue extends unknown = unknown,
>(
	values?: Iterable<GenericValue>,
): Set<GenericValue>;
```

## Paramètres

- `values` : itérable facultatif de valeurs initiales. Sans argument, l’ensemble est vide. Les doublons sont ignorés.

## Valeur de retour

Retourne un `Set<T>` mutable. Le type des valeurs est inféré depuis l’itérable ou défini par le générique. Sans valeurs ni générique, il vaut `unknown`.

Un conteneur peut être initialisé à partir d’un autre conteneur itérable. La nouvelle collection est indépendante, mais les valeurs objets restent partagées par référence.

## Manipuler les valeurs

- `size` indique le nombre de valeurs distinctes.
- `add(value)` ajoute une valeur et son type de retour est `void`. Ajouter une valeur déjà présente ne change pas l’ensemble.
- `has(value)` indique sa présence. `delete(value)` la supprime et retourne `true` si elle était présente, sinon `false`.

Le parcours suit l’ordre de première insertion. Une valeur supprimée puis réinsérée passe en dernière position. L’égalité est celle du `Set` natif, notamment l’identité pour les objets. `undefined` peut être une valeur présente si le type l’autorise.

L’implémentation utilise un `Set` natif mais expose un contrat réduit, marqué comme conteneur DuploJS. Les méthodes `clear`, `forEach`, `keys`, `values` et `entries` ne sont pas exposées. `add` n’est pas chaînable dans ce contrat. `ReadonlySet<T>` retire les opérations d’écriture du type sans copier ni figer l’ensemble. Les mutations restent visibles à travers cette vue.

## Voir aussi

- [DContainer.createMap](/fr/v1/api/lang/container/createMap) : associer des valeurs à des clés.
