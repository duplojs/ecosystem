---
title: "DGenerator.asyncLoopAccumulator - Référence API Generator"
description: "DGenerator.asyncLoopAccumulator produit une séquence asynchrone en conservant un état entre les tours."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "loopAccumulator"
  link: "/fr/v1/api/lang/generator/loopAccumulator"
next:
  text: "createExternalAsyncGenerator"
  link: "/fr/v1/api/lang/generator/createExternalAsyncGenerator"
---

# asyncLoopAccumulator

`DGenerator.asyncLoopAccumulator` produit une séquence asynchrone en conservant un état entre les tours. Elle permet par exemple de suivre un curseur pendant la lecture successive de pages.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/asyncLoopAccumulator.ts-->
```

Le curseur indique la prochaine page et le nombre de pages restantes. Chaque lecture est attendue avant que `next` transmette le curseur mis à jour et la page produite.

## Syntaxe

```ts
export function asyncLoopAccumulator<
	GenericAccumulatorFrom extends EligibleLoopAccumulatorFromValue,
	GenericRawNextOutput extends unknown,
	GenericResult extends DCommon.MaybePromise<LoopAccumulatorResult<
		LoopAccumulatorFromValue<GenericAccumulatorFrom>,
		DCommon.MaybePromise<GenericRawNextOutput | undefined>
	>>,
>(
	initialAccumulator: GenericAccumulatorFrom,
	loop: (params: AsyncLoopAccumulatorParams<LoopAccumulatorFromValue<GenericAccumulatorFrom>, GenericRawNextOutput>) => GenericResult,
): AsyncGenerator<Exclude<Awaited<LoopOutputValue<Awaited<GenericResult>>>, undefined>, unknown, unknown>;
```

### Types auxiliaires

```ts
interface LoopAccumulatorParams<GenericAccumulator extends unknown, GenericRawNextOutput extends unknown> {
	count: number;
	accumulator: GenericAccumulator;
	next<const GenericOutputs extends readonly (GenericRawNextOutput | undefined)[]>(
		accumulator: GenericAccumulator,
		...outputs: GenericOutputs
	): LoopAccumulatorOutputNextResult<GenericAccumulator, GenericOutputs[number]>;
	exit<const GenericOutputs extends readonly (GenericRawNextOutput | undefined)[]>(
		...outputs: GenericOutputs
	): LoopAccumulatorOutputExistResult<GenericOutputs[number]>;
}

export function loopAccumulatorFrom<GenericValue extends unknown>(
	value: GenericValue,
): LoopAccumulatorFromResult<GenericValue>;

interface AsyncLoopAccumulatorParams<GenericAccumulator extends unknown, GenericOutput extends unknown>
	extends LoopAccumulatorParams<GenericAccumulator, DCommon.MaybePromise<GenericOutput | undefined>> {}
```

`EligibleLoopAccumulatorFromValue` désigne les valeurs initiales acceptées directement ou enveloppées avec `loopAccumulatorFrom`. `LoopAccumulatorFromValue` en déduit le type de l’état. `LoopOutputValue` extrait le type des valeurs émises.

## Paramètres

- `initialAccumulator` : état initial. Un `number`, `string`, `bigint` ou `boolean` peut être fourni directement. Utiliser `loopAccumulatorFrom` pour les autres valeurs ou pour fixer explicitement le type.
- `loop` : callback recevant `count`, `accumulator`, `next` et `exit`. Elle retourne le résultat de `next` ou de `exit`.

`next(nouvelAccumulateur, ...valeurs)` transmet le nouvel état au tour suivant et émet les valeurs fournies. `exit(...valeurs)` émet les dernières valeurs puis termine. Les deux acceptent zéro, une ou plusieurs valeurs à émettre. Les valeurs `undefined` sont ignorées. `count` commence à `0` et augmente à chaque tour.

`loopAccumulatorFrom<Type>(valeur)` enveloppe l’état initial et fixe le type utilisé par la callback et par `next`. Il permet notamment de typer un objet, un tableau vide ou une union. La callback reçoit la valeur elle-même, pas son enveloppe. Les primitives fournies directement sont élargies à leur type général. Ce helper établit un contrat TypeScript et ne valide pas les données au runtime.

La callback est exécutée au fil de la consommation. Les valeurs d’un tour sont émises dans l’ordre avant le tour suivant.

La callback peut retourner une promesse. Les valeurs passées à `next` et `exit` peuvent aussi être des promesses. Elles sont résolues dans l’ordre avant leur émission et les résultats `undefined` sont ignorés.

## Valeur de retour

Retourne un générateur asynchrone dont le type des valeurs réunit les sorties de `next` et de `exit`, sans `undefined` et après résolution des promesses. La séquence se termine après les valeurs de `exit`, ou lorsque le consommateur interrompt le générateur.

## Voir aussi

- [DGenerator.loopAccumulator](/fr/v1/api/lang/generator/loopAccumulator) : produire avec un état de façon synchrone.
- [DGenerator.asyncLoop](/fr/v1/api/lang/generator/asyncLoop) : produire sans état entre les tours.
