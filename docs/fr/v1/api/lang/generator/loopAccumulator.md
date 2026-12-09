---
title: "DGenerator.loopAccumulator - Référence API Generator"
description: "DGenerator.loopAccumulator produit une séquence synchrone en conservant un état entre les tours."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "asyncLoop"
  link: "/fr/v1/api/lang/generator/asyncLoop"
next:
  text: "asyncLoopAccumulator"
  link: "/fr/v1/api/lang/generator/asyncLoopAccumulator"
---

# loopAccumulator

`DGenerator.loopAccumulator` produit une séquence synchrone en conservant un état entre les tours. Elle convient lorsque la prochaine valeur dépend des précédentes, comme dans une suite de Fibonacci.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/loopAccumulator.ts-->
```

À chaque tour, `current` est émis et le nouvel état conserve les deux nombres nécessaires au calcul suivant. Après cinq valeurs, `exit()` termine la séquence.

## Syntaxe

```ts
export function loopAccumulator<
	GenericAccumulatorFrom extends EligibleLoopAccumulatorFromValue,
	GenericRawNextOutput extends unknown,
	GenericResult extends LoopAccumulatorResult<LoopAccumulatorFromValue<GenericAccumulatorFrom>, GenericRawNextOutput | undefined>,
>(
	initialAccumulator: GenericAccumulatorFrom,
	loop: (params: LoopAccumulatorParams<LoopAccumulatorFromValue<GenericAccumulatorFrom>, GenericRawNextOutput>) => GenericResult,
): Generator<Exclude<LoopOutputValue<GenericResult>, undefined>, unknown, unknown>;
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
```

`EligibleLoopAccumulatorFromValue` désigne les valeurs initiales acceptées directement ou enveloppées avec `loopAccumulatorFrom`. `LoopAccumulatorFromValue` en déduit le type de l’état. `LoopOutputValue` extrait le type des valeurs émises.

## Paramètres

- `initialAccumulator` : état initial. Un `number`, `string`, `bigint` ou `boolean` peut être fourni directement. Utiliser `loopAccumulatorFrom` pour les autres valeurs ou pour fixer explicitement le type.
- `loop` : callback recevant `count`, `accumulator`, `next` et `exit`. Elle retourne le résultat de `next` ou de `exit`.

`next(nouvelAccumulateur, ...valeurs)` transmet le nouvel état au tour suivant et émet les valeurs fournies. `exit(...valeurs)` émet les dernières valeurs puis termine. Les deux acceptent zéro, une ou plusieurs valeurs à émettre. Les valeurs `undefined` sont ignorées. `count` commence à `0` et augmente à chaque tour.

`loopAccumulatorFrom<Type>(valeur)` enveloppe l’état initial et fixe le type utilisé par la callback et par `next`. Il permet notamment de typer un objet, un tableau vide ou une union. La callback reçoit la valeur elle-même, pas son enveloppe. Les primitives fournies directement sont élargies à leur type général. Ce helper établit un contrat TypeScript et ne valide pas les données au runtime.

La callback est exécutée au fil de la consommation. Les valeurs d’un tour sont émises dans l’ordre avant le tour suivant.

## Valeur de retour

Retourne un générateur synchrone dont le type des valeurs réunit les sorties de `next` et de `exit`, sans `undefined`. La séquence se termine après les valeurs de `exit`, ou lorsque le consommateur interrompt le générateur.

## Voir aussi

- [DGenerator.loop](/fr/v1/api/lang/generator/loop) : produire sans état entre les tours.
- [DGenerator.asyncLoopAccumulator](/fr/v1/api/lang/generator/asyncLoopAccumulator) : attendre des opérations asynchrones.
