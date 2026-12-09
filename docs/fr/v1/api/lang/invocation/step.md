---
title: "Step : suspendre et reprendre un traitement | Invocation"
description: "Confier une donnée et une continuation à une couche appelante avec DInvocation.createStep."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Workflow"
  link: "/fr/v1/api/lang/invocation/workflow"
next:
  text: "Resolver"
  link: "/fr/v1/api/lang/invocation/resolver"
---

# Step

Un Step associe une donnée produite par un traitement à une fonction qui permet de le poursuivre. Il permet de laisser une couche appelante effectuer une opération intermédiaire, puis de lui confier le choix de reprendre le traitement avec le résultat obtenu.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/step/index.ts-->
```

`prepareBook` nettoie d'abord le titre. Il crée ensuite un Step qui expose ce titre et une continuation attendant un identifiant. L'appelant reçoit les deux dans `run`, obtient l'identifiant, puis appelle `nextFunction`. La continuation construit le livre et la promesse retournée par la callback fournit ce résultat à l'appelant.

## Construire un Step

```ts
export function createStep<
	GenericOutput extends unknown,
	GenericFunction extends DCommon.AnyFunction,
>(
	output: GenericOutput,
	nextFunction: GenericFunction,
): Step<GenericOutput, GenericFunction>;
```

- `output` : donnée mise à disposition de la couche appelante.
- `nextFunction` : fonction de continuation. Sa signature détermine les arguments à fournir pour reprendre le traitement et le type de son résultat.

`createStep` retourne un objet `Step`. Il n'exécute pas la continuation. `Step<GenericOutput, GenericFunction>` conserve le type de la donnée et la signature de la fonction.

## Prendre en charge et reprendre

La méthode `run` appelle immédiatement la callback fournie avec `{ output, nextFunction }`. Son résultat est celui de la callback, synchrone ou asynchrone. Le type de ce résultat doit être compatible avec le retour de la continuation, éventuellement enveloppé dans une promesse.

```ts
function run<
	GenericOutputBeforeStep extends DCommon.MaybePromise<
		ReturnType<GenericFunction>
	>,
>(
	beforeStepFunction: (
		params: BeforeStepFunctionParams<
			GenericOutput,
			GenericFunction
		>,
	) => GenericOutputBeforeStep,
): GenericOutputBeforeStep;
```

```ts
interface BeforeStepFunctionParams<
	GenericOutput extends unknown,
	GenericFunction extends DCommon.AnyFunction,
> {
	output: GenericOutput;
	nextFunction: GenericFunction;
}
```

`BeforeStepFunctionParams<GenericOutput, GenericFunction>` décrit l'objet reçu par la callback. `output` est la donnée exposée et `nextFunction` conserve les paramètres et le retour de la continuation. `run` ne l'appelle pas automatiquement. La callback peut choisir de retourner un résultat compatible sans la reprendre.

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/step/skip.ts-->
```

Un Step confie explicitement une continuation à son appelant. Un [Workflow](/fr/v1/api/lang/invocation/workflow) décrit au contraire un parcours avec des effets nommés, interprétés par son consommateur. Step ne fournit pas de table d'effets ni de propagation automatique des refus de Workflow.

## Voir aussi

- [Workflow](/fr/v1/api/lang/invocation/workflow) : orchestrer plusieurs demandes extérieures dans un parcours.
- [Resolver](/fr/v1/api/lang/invocation/resolver) : exécuter des actions requises avant de restituer une valeur.
