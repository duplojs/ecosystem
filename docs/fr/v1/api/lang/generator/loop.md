---
title: "DGenerator.loop - Référence API Generator"
description: "DGenerator.loop crée une séquence synchrone en répétant une opération à la demande."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Generator"
  link: "/fr/v1/api/lang/generator/"
next:
  text: "asyncLoop"
  link: "/fr/v1/api/lang/generator/asyncLoop"
---

# loop

`DGenerator.loop` crée une séquence synchrone en répétant une opération à la demande. Elle convient lorsque chaque valeur peut être calculée à partir du numéro du tour, comme une suite de délais de nouvelle tentative.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/loop.ts-->
```

Les trois délais sont calculés lorsque `DArray.from` consomme le générateur. Au quatrième tour, `exit()` termine la séquence.

## Syntaxe

```ts
export function loop<
	GenericRawNextOutput extends unknown,
	GenericResult extends LoopResult<GenericRawNextOutput | undefined>,
>(
	loop: (params: LoopParams<GenericRawNextOutput>) => GenericResult,
): Generator<Exclude<LoopOutputValue<GenericResult>, undefined>, unknown, unknown>;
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
```

`LoopOutputValue` extrait le type des valeurs émises par les résultats de `next` et `exit`.

## Paramètres

- `loop` : callback recevant `count`, `next` et `exit`. Elle retourne le résultat de `next` ou de `exit`.

La callback reçoit `count`, qui commence à `0` et augmente à chaque tour. Elle retourne `next(...valeurs)` pour émettre les valeurs puis poursuivre, ou `exit(...valeurs)` pour émettre les dernières valeurs puis terminer. Les deux acceptent zéro, une ou plusieurs valeurs. Les valeurs `undefined` sont ignorées.

La production est progressive. La callback ne s’exécute qu’au moment où le générateur est consommé. Les valeurs d’un même tour sont émises dans leur ordre avant le tour suivant.

## Valeur de retour

Retourne un générateur synchrone dont le type des valeurs réunit les sorties de `next` et de `exit`, sans `undefined`. La séquence se termine après les valeurs de `exit`, ou lorsque le consommateur interrompt le générateur.

## Voir aussi

- [DGenerator.asyncLoop](/fr/v1/api/lang/generator/asyncLoop) : produire avec une callback asynchrone.
- [DGenerator.loopAccumulator](/fr/v1/api/lang/generator/loopAccumulator) : conserver un état entre les tours.
