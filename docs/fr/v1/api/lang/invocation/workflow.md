---
title: "Workflow : décrire un parcours et ses effets | Invocation"
description: "Décrire une opération et satisfaire ses demandes extérieures avec DInvocation.createWorkflow et consumeWorkflow."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Flow"
  link: "/fr/v1/api/lang/invocation/flow"
next:
  text: "Step"
  link: "/fr/v1/api/lang/invocation/step"
---

# Workflow

Un Workflow décrit le déroulement d'une opération et les demandes extérieures nécessaires à sa progression. Il conserve les décisions et transformations de l'opération sans choisir les implémentations qui répondent à ces demandes.

Par exemple, une opération métier peut modifier un livre puis demander sa prise en charge avant de poursuivre. Le domaine indique à quel moment transmettre le livre. La couche applicative consomme le Workflow et fournit une fonction de sauvegarde. L'infrastructure peut ensuite implémenter cette fonction. Le Workflow reprend seulement après la réponse de l'implémentation.

## Définir et consommer un parcours

Dans le domaine, `renameBookWorkflow` demande un livre, construit sa nouvelle version et la confie à une action extérieure avant de la retourner.

```ts twoslash
// @filename: examples/v1/api/lang/invocation/workflow/rename-view.ts
// ---cut---
<!--@include: @/examples/v1/api/lang/invocation/workflow/rename.ts-->
```

Le modèle et l'opération de changement de titre sont définis séparément :

<details>
<summary>Voir workflow/book.ts</summary>

```ts twoslash
// @filename: examples/v1/api/lang/invocation/workflow/bookExample.ts
// ---cut---
<!--@include: @/examples/v1/api/lang/invocation/workflow/book.ts-->
```

</details>

Dans l'application, `consumeWorkflow` relie les demandes de l'opération aux fonctions de lecture et de sauvegarde :

```ts twoslash
// @filename: examples/v1/api/lang/invocation/workflow/index.ts
// ---cut---
<!--@include: @/examples/v1/api/lang/invocation/workflow/index.ts-->
```

`createWorkflow` fournit les effets à une fonction d'initialisation, qui retourne une fonction génératrice. Appeler `renameBookWorkflow` crée une exécution. À chaque `yield *`, elle confie une demande à `consumeWorkflow`, qui appelle l'implémentation correspondante et attend son résultat. Le `Right` de lecture fournit le livre au parcours. Après la sauvegarde, le générateur reprend et retourne le livre modifié. Si la lecture ou la sauvegarde renvoie un `Left`, les étapes suivantes ne sont pas exécutées.

La table du consommateur utilise les noms d'effets préfixés, ici `resolve/book` et `commit/book`. TypeScript exige les implémentations nécessaires, y compris celles des Workflows imbriqués, et refuse les clés supplémentaires. Leurs paramètres et le résultat attendu sont déduits des demandes.

Les signatures suivantes sont synthétiques. Le type exact de la table et celui de la promesse sont calculés à partir des effets et des implémentations. TypeScript limite les valeurs émises par le parcours aux effets pris en charge.

```ts
export function createWorkflow<
	GenericWorkflow extends DCommon.AnyFunction<any[], Generator<any>>,
>(
	init: (
		effects: CreateWorkflowInitParams,
	) => GenericWorkflow,
): GenericWorkflow;

export function consumeWorkflow(
	generator: Generator,
	effects: /* implémentations des effets requis */,
): Promise</* résultat du parcours ou Left propagé */>;
```

`CreateWorkflowInitParams` regroupe les quatre effets fournis à l'initialisation :

```ts
interface CreateWorkflowInitParams {
	iterate: typeof workflowIterateGenerator;
	resolve: typeof workflowResolveGenerator;
	commit: typeof workflowCommitGenerator;
	breakIfLeft: typeof workflowBreakIfLeftGenerator;
}
```

Les implémentations peuvent être synchrones ou asynchrones. Un `Left` d'une implémentation interrompt le parcours et devient le résultat de la consommation. Une exception ou une promesse rejetée rejette la promesse et ferme le générateur. L'arrêt ne défait pas les actions déjà réalisées.

## Demander une valeur avec `resolve`

```ts
function workflowResolveGenerator<
	GenericName extends string,
	const GenericInput extends unknown[],
	GenericOutput extends unknown,
>(
	name: GenericName,
	...args: GenericInput
): WorkflowResolveGenerator<GenericName, GenericInput, GenericOutput>;
```

`resolve` est le nom fourni à l'initialisation pour `workflowResolveGenerator`.

`yield *resolve(name, ...args)` demande une valeur extérieure. L'implémentation `resolve/<name>` reçoit les arguments et retourne un `Either`, éventuellement dans une promesse. Le `Right` est déballé pour reprendre le parcours. Un `Left` l'interrompt.

Le type attendu peut provenir du contexte, comme dans `const book: Book.Entity = yield *resolve("book", id)`, ou être explicité par `.expect<Book.Entity>()`, comme dans l'exemple. Sans ces indications, la valeur reste `unknown`. `expect` exprime un contrat de type et ne valide ni ne transforme la valeur au runtime.

## Transmettre une donnée avec `commit`

```ts
function workflowCommitGenerator<
	GenericName extends string,
	GenericInput extends unknown[],
>(
	name: GenericName,
	...args: GenericInput
): WorkflowCommitGenerator<GenericName, GenericInput>;
```

`commit` désigne `workflowCommitGenerator` dans l'initialisation.

`yield *commit(name, ...args)` confie ses arguments à `commit/<name>` et attend sa prise en charge. La valeur de succès de l'implémentation est ignorée et l'expression retourne `void`. Un `Left` interrompt le parcours. Un commit peut également être déclaré sans argument.

Un commit exprime une intention de transmission ou d'action, pas une transaction de base de données. La persistance, l'atomicité et les éventuelles compensations doivent être assurées par les contrats et leurs implémentations.

### Exiger une action identifiée

`commit(name, ...args).withSignature<GenericFunction>()` impose le contrat de fonction choisi, notamment une [SignedFunction](/fr/v1/api/lang/invocation/signedFunction). L'identité de l'action est alors exigée en plus de sa signature TypeScript.

```ts twoslash
// @filename: examples/v1/api/lang/invocation/workflow/effects-view.ts
// ---cut---
<!--@include: @/examples/v1/api/lang/invocation/workflow/effects.ts-->
```

`publish` délègue à `notifyBook` avec `yield *`. La demande de notification du Workflow imbriqué devient une exigence de la table du consommateur, qui doit fournir une fonction signée `Notify` :

```ts twoslash
// @filename: examples/v1/api/lang/invocation/workflow/effects-use.ts
// ---cut---
<!--@include: @/examples/v1/api/lang/invocation/workflow/effects-use.ts-->
```

## Propager un refus avec `breakIfLeft`

```ts
function workflowBreakIfLeftGenerator<
	GenericInput extends (
		| DEither.Left
		| DEither.Right
	),
>(
	input: GenericInput,
): Generator<
	WorkflowEffectBreakIfLeft<GenericInput>,
	DEither.GetValue<Extract<GenericInput, DEither.Right>>
>;
```

`breakIfLeft` désigne `workflowBreakIfLeftGenerator` dans l'initialisation.

`yield *breakIfLeft(result)` reçoit un `Either` déjà disponible, pas une promesse. Sur un `Right`, il fournit sa valeur au parcours. Sur un `Left`, il interrompt la consommation et propage ce refus. Aucune entrée dans la table d'implémentations n'est nécessaire. Dans l'exemple précédent, un livre invalide empêche la notification.

## Parcourir une collection avec `iterate`

`iterate` désigne `workflowIterateGenerator` dans l'initialisation. Sa forme est représentée ici de manière synthétique. Le type exact vérifie que la génératrice enfant ne produit que des effets pris en charge.

```ts
function workflowIterateGenerator<
	GenericName extends string,
	GenericInput extends unknown[],
>(
	name: GenericName,
	...args: GenericInput
): (
	iteratorFunction: (
		item: /* élément fourni */,
	) => Generator,
) => Generator;
```

`yield *iterate(name, ...args)(iteratorFunction)` demande au consommateur une collection et applique la génératrice `iteratorFunction` à chaque élément. Ses effets utilisent la même table d'implémentations. L'expression retourne `void` et n'accumule pas les résultats de réussite.

Le domaine décrit l'archivage d'un rayon. Il demande les livres, applique l'opération d'archivage à chacun et transmet chaque résultat :

```ts twoslash
// @filename: examples/v1/api/lang/invocation/workflow/archive-view.ts
// ---cut---
<!--@include: @/examples/v1/api/lang/invocation/workflow/archive.ts-->
```

L'application fournit le flux de livres et la sauvegarde. Elle choisit ici de traiter deux livres au plus par lot :

```ts twoslash
// @filename: examples/v1/api/lang/invocation/workflow/iterate.ts
// ---cut---
<!--@include: @/examples/v1/api/lang/invocation/workflow/iterate.ts-->
```

L'implémentation `iterate/books` reçoit les arguments de la demande. Elle peut retourner un `Iterable` ou `AsyncIterable`, directement ou dans un `Right`, éventuellement dans une promesse. Un `Left` lors de l'acquisition arrête le parcours. Une fonction seule traite les éléments un par un. La forme `{ getIterator, concurrency }` lance des lots d'au plus `concurrency` traitements et attend chaque lot avant le suivant.

Un `Left` d'un traitement enfant arrête l'itération après le lot courant. Une exception peut rejeter la consommation alors que d'autres traitements déjà lancés continuent. L'itération ne les annule pas. Si toute la collection doit être admissible avant sa modification, vérifier cette condition en amont et fournir au besoin une preuve de validation. Les implémentations restent responsables des garanties qui doivent tenir pendant le traitement.

## Voir aussi

- [Flow](/fr/v1/api/lang/invocation/flow) : composer des étapes et contrôler leur exécution.
- [Step](/fr/v1/api/lang/invocation/step) : confier une donnée et une continuation à un appelant.
- [SignedFunction](/fr/v1/api/lang/invocation/signedFunction) : identifier une action exigée par un commit.
