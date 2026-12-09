---
title: "Resolver : exécuter des actions avant restitution | Invocation"
description: "Associer une valeur à des actions requises et traiter leurs refus avec DInvocation.createResolver."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Step"
  link: "/fr/v1/api/lang/invocation/step"
next:
  text: "Invocation"
  link: "/fr/v1/api/lang/invocation/"
---

# Resolver

Un Resolver associe une valeur à des actions qui doivent être exécutées avant sa restitution. L'opération qui crée le Resolver peut ainsi déclarer les actions nécessaires sans connaître leurs implémentations. La couche qui le reçoit les fournit et récupère la valeur seulement après leur réussite.

## Exemple

```ts twoslash
// @filename: examples/v1/api/lang/invocation/resolver/index.ts
// ---cut---
<!--@include: @/examples/v1/api/lang/invocation/resolver/index.ts-->
```

Le Resolver porte le livre et exige les actions `save` et `notify`. Le consommateur fournit les deux fonctions. Elles reçoivent chacune le livre. Après leur exécution, `resolve` retourne un `Right<"resolve-success", Book.Entity>` contenant cette même valeur. Les résultats des actions réussies ne remplacent pas le livre.

Le livre est une entité Modeling définie dans le contexte des exemples :

<details>
<summary>Voir resolver/book.ts</summary>

```ts twoslash
// @filename: examples/v1/api/lang/invocation/resolver/bookExample.ts
// ---cut---
<!--@include: @/examples/v1/api/lang/invocation/resolver/book.ts-->
```

</details>

## Construire un Resolver

```ts
export function createResolver<
	const GenericValue extends unknown,
>(
	value: GenericValue,
): <
	GenericSubscribers extends (
		| Record<string, (value: GenericValue) => unknown>
		| DCommon.AnyTuple<string>
	),
>() => Resolver<GenericValue, /* actions déclarées */>;
```

Cette signature synthétique représente le calcul des actions par un commentaire. `value` est la valeur à restituer. Le second appel déclare les actions requises par leur type, puis crée le Resolver. Un tuple de noms, comme `["save", "notify"]`, impose ces clés et des fonctions recevant la valeur. Un objet de types de fonctions permet de préciser leur contrat, par exemple pour exiger une `SignedFunction`.

`Resolver<GenericValue, GenericSubscribers>` représente la valeur et les contrats des actions. Les implémentations sont fournies plus tard au moment de la résolution.

Dans cet exemple, le contrat impose une action signée `notify-book`. Une fonction de même forme sans cette identité ne satisfait pas le contrat.

```ts twoslash
// @filename: examples/v1/api/lang/invocation/resolver/signed.ts
// ---cut---
<!--@include: @/examples/v1/api/lang/invocation/resolver/signed.ts-->
```

## Résoudre

### `resolve`

La signature suivante est synthétique. Le type exact rend `whenLeft` obligatoire si les actions peuvent produire un `Left` et calcule les variantes du résultat à partir de son retour.

```ts
function resolve<
	GenericOutput extends unknown,
>(
	subscribers: GenericSubscribers,
	whenLeft?: (
		left: DEither.Left,
		value: GenericValue,
	) => GenericOutput,
): Promise<
	(
		| DEither.Right<"resolve-success", GenericValue>
		| DEither.Left<"resolve-error", Awaited<GenericOutput>>
	)
>;
```

`resolver.resolve(subscribers, whenLeft)` exécute les fonctions de `subscribers` dans l'ordre des valeurs de l'objet JavaScript, en attendant chacune avant la suivante. Elles reçoivent la valeur portée par le Resolver. Un `Left` arrête la séquence. Les autres résultats sont ignorés.

- `subscribers` : objet des actions requises par le contrat.
- `whenLeft` : fonction recevant le premier `Left` et la valeur portée. Elle est exigée par le typage lorsqu'une action peut retourner un `Left`.

Si toutes les actions réussissent, la promesse contient `Right<"resolve-success", valeur>`. En cas de `Left`, `whenLeft` produit la donnée d'un `Left<"resolve-error", ...>`. Son résultat peut être asynchrone. Une exception ou une promesse rejetée rejette la promesse de résolution.

### `runAndResolve`

Cette signature synthétique suit la même règle pour `whenLeft`, en tenant aussi compte du résultat de `theFunction`.

```ts
function runAndResolve<
	GenericOutput extends unknown,
>(
	theFunction: (
		value: GenericValue,
	) => DCommon.MaybePromise<
		(
			| DEither.Right
			| DEither.Left
			| undefined
			| void
		)
	>,
	subscribers: GenericSubscribers,
	whenLeft?: (
		left: DEither.Left,
		value: GenericValue,
	) => GenericOutput,
): Promise<
	(
		| DEither.Right<"resolve-success", GenericValue>
		| DEither.Left<"resolve-error", Awaited<GenericOutput>>
	)
>;
```

`resolver.runAndResolve(theFunction, subscribers, whenLeft)` exécute d'abord `theFunction` avec la valeur, puis les actions de `subscribers` si cette première étape ne retourne pas de `Left`. Le gestionnaire `whenLeft` est requis si l'étape initiale ou une action peut retourner un `Left`.

```ts twoslash
// @filename: examples/v1/api/lang/invocation/resolver/refusal.ts
// ---cut---
<!--@include: @/examples/v1/api/lang/invocation/resolver/refusal.ts-->
```

Dans cet exemple, la sauvegarde initiale renvoie un refus. Le gestionnaire associe ce refus à l'identifiant du livre. La notification n'est pas appelée et le résultat est un `Left` nommé `resolve-error`. Si la sauvegarde réussissait, la notification serait exécutée avant la restitution du livre. Les actions précédemment exécutées ne sont pas annulées. Resolver n'établit pas de transaction ni de rollback.

Cette séparation permet à une opération de déclarer ses besoins sans appeler directement les fonctions techniques. Elle permet aussi au consommateur de fournir les actions et de traiter le refus avant de recevoir la valeur.

## Voir aussi

- [SignedFunction](/fr/v1/api/lang/invocation/signedFunction) : exiger une action identifiée dans le contrat des abonnés.
- [Workflow](/fr/v1/api/lang/invocation/workflow) : décrire un parcours comportant plusieurs demandes et reprises.
