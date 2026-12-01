---
title: "DEither.rightPipe | enchaîner des traitements sur les réussites"
description: "DEither.rightPipe enchaîne des étapes synchrones et propage le premier Left."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "unwrapSelectionOrThrow"
  link: "/fr/v1/api/lang/either/unwrapSelectionOrThrow"
next:
  text: "rightAsyncPipe"
  link: "/fr/v1/api/lang/either/rightAsyncPipe"
---

# rightPipe

Enchaîne des étapes synchrones sur une valeur et interrompt le traitement dès qu’un `Left` apparaît.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/rightPipe.ts-->
```

Le nom est nettoyé et passé en minuscules avant sa validation. Si `validateName` retourne un `Left`, le découpage n’est pas exécuté.

## Syntaxe

Les déclarations suivantes sont synthétiques. Elles montrent le chaînage de deux étapes. Les surcharges acceptent de une à quinze étapes et vérifient le type transmis entre chacune d’elles.

```ts
export function rightPipe<
	const GenericInput extends unknown,
	const GenericOutputPipe1 extends unknown,
	const GenericOutputPipe2 extends unknown,
>(
	input: GenericInput,
	pipe1: RightPipeFunction<GenericInput, GenericOutputPipe1>,
	pipe2: RightPipeFunction<GenericOutputPipe1, GenericOutputPipe2>,
): RightPipeResult<
		GenericInput | GenericOutputPipe1 | GenericOutputPipe2,
		GenericOutputPipe2
	>;
```

`RightPipeFunction` représente une étape dont le paramètre est déduit de la sortie précédente. `RightPipeResult` représente le calcul du résultat et des `Left` susceptibles d’être propagés.

## Paramètres

- `input` : valeur initiale, brute ou `Either`. Un `Right` fournit sa valeur à la première étape. Un `Left` interrompt immédiatement le traitement.
- `pipe1`, `pipe2`, … : fonctions exécutées dans l’ordre. Chaque étape reçoit la valeur brute précédente ou la valeur contenue dans le `Right` précédent. Elle peut retourner une valeur brute, un `Right` ou un `Left`.

## Valeur de retour

Retourne le premier `Left` rencontré, sans exécuter les étapes suivantes. Si toutes les étapes sont exécutées, retourne leur résultat final : un `Right` est conservé tel quel et une valeur brute est enveloppée dans un `Success`.

Le type réunit les `Left` possibles de l’entrée et des étapes avec le résultat final. Les `Right` intermédiaires sont déballés et leur information ne figure pas dans le résultat final.

## Voir aussi

- [DEither.rightAsyncPipe](/fr/v1/api/lang/either/rightAsyncPipe) : attendre des étapes asynchrones avec la même propagation des `Left`.
- [DEither.group](/fr/v1/api/lang/either/group) : regrouper plusieurs résultats avant de poursuivre un traitement.
