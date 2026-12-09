---
title: "Flow : composer et contrôler un traitement | Invocation"
description: "Composer des étapes synchrones et asynchrones et contrôler leur exécution avec DInvocation.flow."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "withAdditionalResult"
  link: "/fr/v1/api/lang/invocation/withAdditionalResult"
next:
  text: "Workflow"
  link: "/fr/v1/api/lang/invocation/workflow"
---

# Flow

Un Flow construit une fonction à partir d'étapes successives. Chaque étape reçoit le résultat de la précédente et peut aussi accéder à l'argument initial. Les étapes peuvent être synchrones ou asynchrones. Le Flow attend chacune d'elles avant de poursuivre et retourne toujours une promesse.

Les contrôleurs s'insèrent entre ces étapes pour modifier leur exécution. Ils permettent par exemple d'arrêter le parcours sur un refus, de réessayer une opération ou de réguler les appels concurrents. Leur position détermine quelles étapes sont concernées.

## Construire et appeler un Flow

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/flow/index.ts-->
```

La première étape nettoie le texte recherché. La deuxième attend les livres trouvés. La dernière reçoit ces livres et retrouve la langue dans la requête initiale. La promesse contient l'objet qui associe les résultats à cette langue. Une exception ou une promesse rejetée rejette la promesse du Flow.

La signature suivante illustre la composition de deux étapes. Les surcharges de `flow` prennent en charge davantage d'étapes et les contrôleurs. Les types des résultats intermédiaires et des sorties anticipées sont calculés pour chaque composition.

```ts
export function flow<
	const GenericInput extends unknown,
	const GenericIntermediate extends unknown,
	const GenericOutput extends unknown,
>(
	first: (
		input: GenericInput,
		argument: GenericInput,
	) => GenericIntermediate,
	second: (
		input: Awaited<GenericIntermediate>,
		argument: GenericInput,
	) => GenericOutput,
): (
	input: GenericInput,
) => Promise<Awaited<GenericOutput>>;
```

## Filtrer et réessayer

### `filter`

```ts
function filter<
	GenericInput extends unknown,
	GenericOutput extends unknown,
>(
	filterFunction: (
		input: GenericInput,
	) => GenericOutput,
): FlowControllerFilter<GenericInput, GenericOutput>;
```

`DInvocation.filter(filterFunction)` exécute une fonction avec la valeur courante. Une valeur ordinaire poursuit le parcours. Un `Right` est déballé et sa valeur est transmise à l'étape suivante. Un `Left` arrête le Flow et devient son résultat. La fonction peut aussi retourner une promesse.

Dans cet exemple, une recherche vide devient un `Left` et n'atteint pas `findBooks`. Une recherche non vide devient un `Right` dont le texte est déballé avant l'appel à `findBooks`.

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/flow/filter.ts-->
```

### `retry`

```ts
function retry<
	GenericInput extends unknown,
>(
	params: RetryParams,
): FlowControllerRetry<GenericInput>;

interface RetryParams {
	times?: number;
	timeout?: DCommon.TimeInString;
}
```

`DInvocation.retry({ times, timeout })` réexécute les étapes qui le précèdent tant que leur résultat est un `Left` brut. `times` fixe le nombre total de tentatives pour une valeur positive, première exécution comprise. Au moins une tentative est exécutée même si `times` vaut zéro ou moins. Sans `times`, le nombre de tentatives est illimité. `timeout` indique la pause entre tentatives et peut être omis. Les exceptions et promesses rejetées ne sont pas réessayées. Une sortie anticipée d'un contrôleur précédent n'est pas un `Left` brut à réessayer.

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/flow/filter-retry.ts-->
```

`saveTitle` peut échouer si le stockage est indisponible. Le Flow tente l'enregistrement jusqu'à trois fois. Si une tentative réussit, `filter` déballe le titre et `DString.prepend` prépare le message. Si le dernier résultat est encore un `Left`, `filter` le retourne sans construire de message. Ici, sa fonction d'identité sert à traiter le `Either` déjà produit par la sauvegarde. Sans ce contrôleur, le `Left` continuerait vers l'étape suivante comme une valeur ordinaire. Une nouvelle tentative peut répéter les effets des étapes précédentes.

## Réguler les appels

### `debounce`

```ts
function debounce<
	GenericInput extends unknown,
>(
	debounce: DCommon.TimeInString,
): FlowControllerDebounce<GenericInput>;
```

`DInvocation.debounce<GenericInput>(duration)` attend une période sans nouvelle arrivée au contrôleur. Une arrivée remplace l'attente précédente, qui retourne `Left<"debounce-reject">`. Seule la dernière attente non remplacée poursuit. Les étapes placées avant le contrôleur s'exécutent pour chaque appel.

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/flow/timing.ts-->
```

La seconde recherche arrive pendant l'attente de la première. `firstResult` reçoit `debounce-reject`, sans appeler `findBooks`. Après une période sans nouvelle recherche, la seconde poursuit avec `"typescript"` et `lastResult` reçoit les livres trouvés.

### `throttling`

```ts
function throttling<
	GenericInput extends unknown,
>(
	throttling: DCommon.TimeInString,
): FlowControllerThrottling<GenericInput>;
```

`DInvocation.throttling<GenericInput>(duration)` laisse passer immédiatement la première arrivée. Pendant l'intervalle, il conserve une attente qui pourra poursuivre. Si une nouvelle arrivée la remplace, l'attente remplacée retourne `Left<"throttling-reject">`. Contrairement à `debounce`, le premier appel ne doit pas attendre une période de silence.

Dans cet exemple, la première sauvegarde passe le contrôleur immédiatement, puis attend `timeout` avant `saveDraft`. Pendant l'intervalle de limitation, la dernière attente remplace la précédente. Les trois résultats restent distincts : `secondResult` porte le refus de l'attente remplacée.

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/flow/controls.ts-->
```

### `exclusive`

```ts
function exclusive<
	GenericInput extends unknown,
>(): FlowControllerExclusive<GenericInput>;
```

`DInvocation.exclusive<GenericInput>()` accepte une exécution et refuse celles qui atteignent le même contrôleur pendant qu'elle est active avec `Left<"exclusive-reject">`. Le verrou est libéré à la fin du Flow, y compris lors d'une erreur ou d'une sortie anticipée. Une instance partagée entre plusieurs Flows partage son verrou.

La première sauvegarde garde le verrou jusqu'à la fin du Flow. La seconde, lancée pendant que la première est en cours, reçoit `exclusive-reject` sans appeler `saveDraft`.

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/flow/exclusive.ts-->
```

## Attendre et annuler

### `timeout`

```ts
function timeout<
	GenericInput extends unknown,
>(
	timeout: DCommon.TimeInString,
): FlowControllerTimeout<GenericInput>;
```

`DInvocation.timeout(duration)` ajoute une pause entre les étapes précédentes et suivantes, sans modifier la valeur transmise. Une sortie anticipée précédente est transmise sans attendre. Cette pause ne constitue pas un délai maximal d'exécution.

### `aborter`

```ts
function aborter<
	GenericInput extends unknown,
	GenericOutput extends unknown,
>(
	theFunction: (
		input: GenericInput,
		aborter: AbortController,
	) => GenericOutput,
	params?: FlowControllerAborterParams,
): FlowControllerAborter<GenericInput, GenericOutput>;

interface FlowControllerAborterParams {
	timeout?: DCommon.TimeInString;
}
```

`DInvocation.aborter(theFunction, { timeout })` appelle `theFunction` avec la valeur courante et un `AbortController`. Une nouvelle arrivée au même contrôleur signale l'annulation de l'exécution précédente. L'option `timeout` signale aussi l'annulation après la durée indiquée. La fonction doit coopérer avec le signal, car le contrôleur ne force pas sa résolution. Une annulation reconnue produit `Left<"signal-aborted", AbortErrorFlowController>`. Les autres erreurs sont propagées.

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/flow/aborter.ts-->
```

La seconde recherche signale l'annulation de la première. `findBooks` doit utiliser le signal pour réagir à cette demande. Les durées des contrôleurs utilisent `DCommon.TimeInString`, par exemple `"300ms"` ou `"5s"`. Le déclenchement effectif dépend de l'ordonnanceur et de la coopération de l'opération annulée.

## Voir aussi

- [Workflow](/fr/v1/api/lang/invocation/workflow) : décrire un parcours dont les demandes extérieures sont fournies à la consommation.
- [Either](/fr/v1/api/lang/either/) : représenter les succès et les refus transmis par les étapes.
