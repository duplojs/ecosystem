---
title: "DContainer.createQueue | limiter les tâches simultanées"
description: "DContainer.createQueue permet de limiter les tâches simultanées."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createCircularDoublyLinkedList"
  link: "/fr/v1/api/lang/container/createCircularDoublyLinkedList"
next:
  text: "Container"
  link: "/fr/v1/api/lang/container/"
---

# createQueue

`DContainer.createQueue` organise des tâches en limitant le nombre d’exécutions simultanées. Elle permet par exemple de traiter plusieurs requêtes sans les lancer toutes à la fois. Une place libérée permet à une tâche en attente de démarrer.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/container/createQueue/index.ts-->
```

## Syntaxe

```ts
export function createQueue(
	params?: CreateQueueParams,
): Queue;

export interface CreateQueueParams {
	concurrency?: number;
}
```

La méthode `add` possède la signature suivante :

```ts
add<
	GenericOutput extends unknown,
>(
	task: () => GenericOutput,
): Promise<
	| Awaited<GenericOutput>
	| DEither.Left<"execution-error", unknown>
>;
```

## Paramètres

- `params` : configuration facultative. `concurrency` fixe le seuil d’exécutions simultanées. Sa valeur par défaut est `1`, également utilisée si la valeur fournie est inférieure à `1`. Choisissez un entier positif pour exprimer un nombre de places.

## Valeur de retour

Retourne une `Queue` partagée par les tâches ajoutées. `concurrency` indique le seuil configuré et `inRunning` le nombre de places actuellement occupées, y compris celles réservées avec `addExternal`. Ces propriétés sont en lecture seule dans TypeScript.

## Ajouter et attendre les tâches

`add(task)` reçoit une fonction sans argument. Elle peut retourner une valeur ou une promesse. Si une place est disponible, la tâche est lancée immédiatement. Sinon, elle attend son tour. Les tâches en attente sont prises en charge dans leur ordre d’ajout.

L’appel retourne une promesse résolue avec la valeur de la tâche. Si celle-ci lève une exception ou retourne une promesse rejetée, la promesse de `add` est résolue avec un `DEither.Left<"execution-error", unknown>` contenant l’erreur. La place est alors libérée et la file poursuit son travail. Une valeur normale peut elle-même être un `Left`, il appartient donc à la tâche et à son appelant de définir un contrat de résultat non ambigu.

Avec une concurrence de `1`, les tâches attendent chacune la fin de la précédente. Avec une valeur supérieure, plusieurs tâches peuvent progresser en même temps. Leur ordre de fin dépend de leur durée et n’est pas garanti. La file ne fournit pas de méthode publique pour annuler les tâches ou attendre globalement sa vidange. Conservez les promesses retournées par `add` pour attendre les résultats qui vous intéressent.

## Réserver une place pour une opération externe

`addExternal()` attend son tour dans la même file et retourne une promesse. Une fois résolue, elle fournit une fonction de libération. La place reste occupée jusqu’à son appel. Appelez-la même si l’opération externe échoue, par exemple dans `finally`, afin de permettre aux tâches suivantes de démarrer.

## Exemples complémentaires

### Traiter une erreur et poursuivre la file

```ts twoslash
<!--@include: @/examples/v1/api/lang/container/createQueue/error.ts-->
```

### Réserver puis libérer une place

```ts twoslash
<!--@include: @/examples/v1/api/lang/container/createQueue/external.ts-->
```

## Voir aussi

- [DEither.unwrapLeft](/fr/v1/api/lang/either/unwrapLeft) : récupérer la cause d’un échec.
- [DContainer.createCircularDoublyLinkedList](/fr/v1/api/lang/container/createCircularDoublyLinkedList) : manipuler une collection aux deux extrémités.
