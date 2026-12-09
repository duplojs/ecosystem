---
title: "DInvocation.withAdditionalResult - Référence API Invocation"
description: "DInvocation.withAdditionalResult permet d’étendre le contrat de résultat d’une fonction avec des issues supplémentaires."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "SignedFunction"
  link: "/fr/v1/api/lang/invocation/signedFunction"
next:
  text: "Flow"
  link: "/fr/v1/api/lang/invocation/flow"
---

# withAdditionalResult

Le domaine peut décrire les issues métier d'une recherche sans prévoir les problèmes propres au stockage. La couche applicative peut étendre ce contrat pour prendre aussi en compte un refus technique, comme un stockage indisponible.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/withAdditionalResult.ts-->
```

`BookRepository` est le contrat du domaine. L'application définit `BookRepositoryPort` à partir de ce contrat et ajoute un `Left` technique à `findById`. Le domaine reste indépendant de ce refus lié au stockage.

<details>
<summary>Voir withAdditionalResult/domain.ts</summary>

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/withAdditionalResult/domain.ts-->
```

</details>

## Étendre un contrat

`AddAdditionalResultOnFunction<Function, Result>` étend une fonction. `AddAdditionalResultOnMethods<Object, Results>` applique cette extension aux méthodes nommées dans `Results`, dont chaque propriété indique le résultat supplémentaire. Les autres propriétés restent inchangées.

Le type étendu est une union entre la fonction d'origine et une branche sans paramètres produisant le résultat supplémentaire. Lorsque le retour initial est une promesse ou un `AsyncIterable`, cette branche retourne une promesse du résultat supplémentaire. Cette union conserve la signature d'origine, y compris ses génériques, au lieu de reconstruire son retour. Elle porte aussi une Evidence exigée pour son implémentation.

## Fournir l'implémentation

```ts
export function withAdditionalResult<
	GenericFunction extends (
		& DCommon.AnyFunction
		& DInvocation.Evidence<"function-with-additional-result">
	),
>(
	theFunction: (
		...args: Exclude<Parameters<GenericFunction>, readonly []> extends never
			? readonly []
			: Exclude<Parameters<GenericFunction>, readonly []>
	) => (
		| Exclude<ReturnType<GenericFunction>, Promise<any>>
		| (
			Extract<ReturnType<GenericFunction>, Promise<any>> extends never
				? never
				: DCommon.MergePromise<ReturnType<GenericFunction>>
		)
	),
): GenericFunction;
```

L'infrastructure implémente le Port avec `withAdditionalResult`. La méthode peut retourner un livre, une absence ou le refus technique déclaré par l'application.

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/withAdditionalResult/implementation.ts-->
```

<details>
<summary>Voir withAdditionalResult/bookRepositoryPort.ts</summary>

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/withAdditionalResult/bookRepositoryPort.ts-->
```

</details>

`withAdditionalResult(theFunction)` reçoit la fonction qui réalise le contrat étendu et la retourne avec le type attendu. Dans un contexte typé, les paramètres métier restent requis et les retours promis sont réunis pour vérifier la callback. La fonction n'est ni exécutée ni enveloppée, et aucun résultat n'est converti ou validé.

Le type public est restitué par une assertion interne. En particulier, les relations entre génériques d'une fonction d'origine ne sont pas toutes vérifiées dans la callback. L'auteur de l'implémentation doit les respecter effectivement, même si la callback compile.

## Voir aussi

- [Port](/fr/v1/api/lang/invocation/port) : fournir l'implémentation du contrat étendu.
- [Evidence](/fr/v1/api/lang/invocation/evidence) : comprendre les marques de type utilisées par le contrat.
