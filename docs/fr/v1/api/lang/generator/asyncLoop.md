---
title: "DGenerator.asyncLoop | produire une séquence asynchrone"
description: "Découvrez le fonctionnement et les usages de DGenerator.asyncLoop."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "loop"
  link: "/fr/v1/api/lang/generator/loop"
next:
  text: "loopAccumulator"
  link: "/fr/v1/api/lang/generator/loopAccumulator"
---

# asyncLoop

`DGenerator.asyncLoop` crée une séquence asynchrone à la demande. Elle convient aux opérations qui attendent un résultat à chaque tour, par exemple la lecture successive de pages.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/asyncLoop.ts-->
```

La lecture de chaque page est attendue avant son émission. `DArray.from` consomme le générateur et retourne une promesse contenant les pages reçues.

## Syntaxe

```ts
export function asyncLoop<
	GenericRawNextOutput extends unknown,
	GenericResult extends DCommon.MaybePromise<LoopResult<DCommon.MaybePromise<GenericRawNextOutput | undefined>>>,
>(
	loop: (params: AsyncLoopParams<GenericRawNextOutput>) => GenericResult,
): AsyncGenerator<Exclude<Awaited<LoopOutputValue<Awaited<GenericResult>>>, undefined>, unknown, unknown>;
```

### Types auxiliaires

```ts
interface LoopParams<GenericRawNextOutput extends unknown> {
	count: number;
	next<const GenericOutputs extends readonly (GenericRawNextOutput | undefined)[]>(
		...outputs: GenericOutputs
	): LoopOutputNextResult<GenericOutputs[number]>;
	exit<const GenericOutputs extends readonly (GenericRawNextOutput | undefined)[]>(
		...outputs: GenericOutputs
	): LoopOutputExistResult<GenericOutputs[number]>;
}

interface AsyncLoopParams<GenericOutput extends unknown>
	extends LoopParams<DCommon.MaybePromise<GenericOutput | undefined>> {}
```

`LoopOutputValue` extrait le type des valeurs émises par les résultats de `next` et `exit`.

## Paramètres

- `loop` : callback recevant `count`, `next` et `exit`. Elle retourne le résultat de `next` ou de `exit`.

La callback reçoit `count`, qui commence à `0` et augmente à chaque tour. Elle retourne `next(...valeurs)` pour émettre les valeurs puis poursuivre, ou `exit(...valeurs)` pour émettre les dernières valeurs puis terminer. Les deux acceptent zéro, une ou plusieurs valeurs. Les valeurs `undefined` sont ignorées.

La production est progressive. La callback ne s’exécute qu’au moment où le générateur est consommé. Les valeurs d’un même tour sont émises dans leur ordre avant le tour suivant.

La callback peut retourner une promesse. Les valeurs passées à `next` et `exit` peuvent aussi être des promesses. Elles sont résolues dans l’ordre avant leur émission et les résultats `undefined` sont ignorés.

## Valeur de retour

Retourne un générateur asynchrone dont le type des valeurs réunit les sorties de `next` et de `exit`, sans `undefined` et après résolution des promesses. La séquence se termine après les valeurs de `exit`, ou lorsque le consommateur interrompt le générateur.

## Voir aussi

- [DGenerator.loop](/fr/v1/api/lang/generator/loop) : produire une séquence synchrone.
- [DGenerator.asyncLoopAccumulator](/fr/v1/api/lang/generator/asyncLoopAccumulator) : conserver un état entre les tours.
