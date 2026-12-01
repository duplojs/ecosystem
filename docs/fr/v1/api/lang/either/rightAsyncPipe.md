---
title: "DEither.rightAsyncPipe | enchaîner des traitements asynchrones"
description: "DEither.rightAsyncPipe attend chaque étape et propage le premier Left."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "rightPipe"
  link: "/fr/v1/api/lang/either/rightPipe"
next:
  text: "group"
  link: "/fr/v1/api/lang/either/group"
---

# rightAsyncPipe

Enchaîne des étapes synchrones ou asynchrones en attendant chaque résultat et interrompt le traitement dès qu’un `Left` apparaît.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/rightAsyncPipe.ts-->
```

La recherche du nom est attendue avant les transformations synchrones. Si la recherche ou la validation retourne un `Left`, les étapes suivantes ne sont pas exécutées.

## Syntaxe

Les déclarations suivantes sont synthétiques. Elles montrent le chaînage de deux étapes. Les surcharges acceptent de une à quinze étapes et vérifient le type transmis entre chacune d’elles.

```ts
export function rightAsyncPipe<
	const GenericInput extends unknown,
	const GenericOutputPipe1 extends unknown,
	const GenericOutputPipe2 extends unknown,
>(
	input: GenericInput,
	pipe1: RightAsyncPipeFunction<GenericInput, GenericOutputPipe1>,
	pipe2: RightAsyncPipeFunction<GenericOutputPipe1, GenericOutputPipe2>,
): Promise<RightAsyncPipeResult<
		GenericInput | GenericOutputPipe1 | GenericOutputPipe2,
		GenericOutputPipe2
	>>;
```

`RightAsyncPipeFunction` représente une étape dont le paramètre est déduit de la sortie précédente. `RightAsyncPipeResult` représente le calcul du résultat et des `Left` susceptibles d’être propagés.

## Paramètres

- `input` : valeur initiale ou promesse de cette valeur, brute ou `Either`. Après résolution, un `Right` fournit sa valeur à la première étape et un `Left` interrompt le traitement.
- `pipe1`, `pipe2`, … : fonctions exécutées dans l’ordre. Chacune reçoit la valeur brute ou celle contenue dans le `Right` précédent après résolution. Elle peut retourner une valeur ou une promesse, contenant éventuellement un `Right` ou un `Left`.

## Valeur de retour

Retourne une `Promise` qui résout vers le premier `Left` rencontré, sans exécuter les étapes suivantes. Si toutes les étapes sont exécutées, elle résout vers leur résultat final : un `Right` est conservé tel quel et une valeur brute est enveloppée dans un `Success`.

Le type réunit les `Left` possibles après résolution avec le résultat final. Les `Right` intermédiaires sont déballés. Une promesse rejetée ou une exception est propagée par rejet, elle n’est pas convertie en `Left`.

## Voir aussi

- [DEither.rightPipe](/fr/v1/api/lang/either/rightPipe) : composer des étapes synchrones.
- [DEither.asyncGroup](/fr/v1/api/lang/either/asyncGroup) : regrouper des résultats synchrones ou asynchrones.
- [DEither.asyncSafeCallback](/fr/v1/api/lang/either/asyncSafeCallback) : convertir une exception ou un rejet en résultat explicite.
