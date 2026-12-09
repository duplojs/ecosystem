---
title: "DContainer.createCircularDoublyLinkedList | manipuler une liste aux deux extrémités"
description: "DContainer.createCircularDoublyLinkedList permet de manipuler une liste aux deux extrémités."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createStack"
  link: "/fr/v1/api/lang/container/createStack"
next:
  text: "createQueue"
  link: "/fr/v1/api/lang/container/createQueue"
---

# createCircularDoublyLinkedList

`DContainer.createCircularDoublyLinkedList` crée une liste mutable dont on peut ajouter, consulter et retirer les valeurs au début comme à la fin. Elle convient à une collection qui évolue régulièrement aux deux extrémités.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/container/createCircularDoublyLinkedList/index.ts-->
```

## Syntaxe

```ts
export function createCircularDoublyLinkedList<
	GenericValue extends unknown = unknown,
>(
	iterable?: Iterable<GenericValue>,
): CircularDoublyLinkedList<GenericValue>;
```

## Paramètres

- `iterable` : valeurs initiales facultatives, ajoutées dans l’ordre de parcours. Sans argument, la liste est vide. Les doublons sont conservés.

## Valeur de retour

Retourne une `CircularDoublyLinkedList<T>` mutable et itérable. Le type des valeurs est inféré depuis l’itérable ou défini par le générique. Sans valeur ni générique, il vaut `unknown`.

## Manipuler la liste

Une liste doublement chaînée relie chaque nœud au précédent et au suivant. Elle est circulaire car le dernier rejoint le premier et inversement. Cette organisation permet de travailler aux deux extrémités sans déplacer toutes les valeurs. Elle ne signifie pas que l’itération publique tourne indéfiniment : sans mutation pendant le parcours, celle-ci produit chaque valeur une fois, du début à la fin.

- `add(value)` ajoute à la fin et `prepend(value)` ajoute au début. Les deux modifient la liste et retournent `void`.
- `first()` et `last()` lisent les valeurs aux extrémités sans les retirer.
- `shift()` retire la première valeur et `pop()` la dernière. Ces quatre méthodes retournent `undefined` si la liste est vide.
- `length` indique le nombre de valeurs et `clear()` vide la liste.

Si la liste ne contient qu’une valeur, les deux extrémités la désignent. La retirer laisse la liste vide. Si `undefined` fait partie des valeurs autorisées, utilisez `length` pour distinguer cette valeur d’une liste vide.

`firstNode` expose le premier nœud ou `undefined` si la liste est vide. Un nœud donne accès en lecture seule à `value`, `next` et `previous`. Pour un nœud unique, ces deux liens renvoient à ce même nœud. Les méthodes de la liste restent le moyen de modifier la collection.

## Exemples complémentaires

### Retirer le seul élément et réutiliser la liste

```ts twoslash
<!--@include: @/examples/v1/api/lang/container/createCircularDoublyLinkedList/single.ts-->
```

### Observer les liens circulaires

```ts twoslash
<!--@include: @/examples/v1/api/lang/container/createCircularDoublyLinkedList/nodes.ts-->
```

## Voir aussi

- [DContainer.createStack](/fr/v1/api/lang/container/createStack) : retirer les valeurs dans l’ordre inverse de leur ajout.
