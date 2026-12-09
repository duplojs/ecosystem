---
title: "DGenerator.createExternalAsyncGenerator - Référence API Generator"
description: "DGenerator.createExternalAsyncGenerator crée un générateur asynchrone qui attend une valeur ou un signal de fin fourni par un producteur extérieur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "asyncLoopAccumulator"
  link: "/fr/v1/api/lang/generator/asyncLoopAccumulator"
next:
  text: "map"
  link: "/fr/v1/api/lang/generator/map"
---

# createExternalAsyncGenerator

`DGenerator.createExternalAsyncGenerator` crée un générateur asynchrone qui attend une valeur ou un signal de fin fourni par un producteur extérieur. Il permet de relier une opération en attente à une notification ultérieure. Chaque instance transmet au plus une valeur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/createExternalAsyncGenerator.ts-->
```

La première demande de consommation installe l’attente. Le producteur transmet ensuite la mesure avec `next`. Le second exemple utilise `exit` pour terminer une attente sans mesure.

## Syntaxe

```ts
export function createExternalAsyncGenerator<
	GenericItem extends unknown,
>(): {
	asyncGenerator: AsyncGenerator<Awaited<GenericItem>, void, unknown>;
	next: (item: GenericItem) => undefined;
	exit: () => undefined;
};
```

## Valeur de retour

Retourne un objet contenant :

- `asyncGenerator` : générateur asynchrone consommé par le destinataire. Il attend au plus une valeur, puis se termine.
- `next(item)` : transmet `item` à une attente active. Cette méthode retourne `undefined`.
- `exit()` : termine une attente active sans émettre de valeur. Cette méthode retourne `undefined`.

## Points d’attention

La consommation doit commencer avant l’appel à `next` ou `exit`. Un appel avant la première demande de valeur est ignoré. Une fois l’attente résolue, les appels suivants n’ajoutent aucune valeur. Il n’y a pas de file d’attente. Pour plusieurs notifications, créer une nouvelle instance pour chaque attente ou choisir une autre abstraction.

Une promesse passée comme valeur est résolue par le générateur avant son émission. Son type produit est donc `Awaited<GenericItem>`.

## Voir aussi

- [DGenerator.asyncLoop](/fr/v1/api/lang/generator/asyncLoop) : produire une séquence par répétition asynchrone.
