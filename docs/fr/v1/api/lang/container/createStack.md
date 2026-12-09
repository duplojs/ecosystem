---
title: "DContainer.createStack | gérer une pile de valeurs"
description: "DContainer.createStack permet de gérer une pile de valeurs."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createSet"
  link: "/fr/v1/api/lang/container/createSet"
next:
  text: "createCircularDoublyLinkedList"
  link: "/fr/v1/api/lang/container/createCircularDoublyLinkedList"
---

# createStack

`DContainer.createStack` crée une pile mutable. Son principe LIFO signifie que la dernière valeur ajoutée est la première retirée. Cette organisation convient par exemple à un historique d’actions à annuler.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/container/createStack.ts-->
```

## Syntaxe

```ts
export function createStack<
	GenericValue extends unknown = unknown,
>(
	defaultValue?: Iterable<GenericValue>,
): Stack<GenericValue>;
```

## Paramètres

- `defaultValue` : itérable initial facultatif, copié dans son ordre de parcours. Sans argument, la pile est vide. Les doublons sont conservés.

## Valeur de retour

Retourne une `Stack<T>` mutable et itérable. Son type est inféré depuis l’itérable ou défini par le générique. Sans valeur ni générique, il vaut `unknown`.

## Manipuler la pile

- `push(...values)` ajoute les valeurs dans l’ordre fourni et retourne la nouvelle longueur.
- `pop()` retire et retourne la dernière valeur, ou `undefined` si la pile est vide.
- `length` donne le nombre de valeurs. `clear()` vide la pile, qui reste utilisable.

Le parcours lit les valeurs du bas vers le sommet sans les retirer. Si `undefined` est une valeur autorisée, le résultat de `pop` seul ne distingue pas cette valeur d’une pile vide.

## Voir aussi

- [DContainer.createCircularDoublyLinkedList](/fr/v1/api/lang/container/createCircularDoublyLinkedList) : manipuler les deux extrémités d’une collection.
