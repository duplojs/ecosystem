---
title: "DCommon.asyncPipe | référence API Common"
description: "DCommon.asyncPipe : enchaîne des transformations en attendant leurs résultats."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "pipe"
  link: "/fr/v1/api/lang/common/pipe"
next:
  text: "innerPipe"
  link: "/fr/v1/api/lang/common/innerPipe"
---

# asyncPipe

`DCommon.asyncPipe` enchaîne des transformations synchrones ou asynchrones. Il attend la valeur initiale et le résultat de chaque étape avant de transmettre la valeur résolue à la suivante.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/asyncPipe/index.ts-->
```

## Syntaxe

Cette signature montre la surcharge à deux étapes. Les surcharges acceptent de une à quinze étapes et vérifient chaque enchaînement.

```ts
export function asyncPipe<
	const GenericInput extends unknown,
	const GenericOutputPipe1 extends unknown,
	const GenericOutputPipe2 extends unknown,
>(
	input: GenericInput,
	pipe1: (input: Awaited<GenericInput>) => GenericOutputPipe1,
	pipe2: (input: Awaited<GenericOutputPipe1>) => GenericOutputPipe2,
): Promise<BreakGenericLink<Awaited<GenericOutputPipe2>>>;
```

`BreakGenericLink` conserve le type du résultat tout en rompant son lien générique avec la composition.

## Paramètres

- `input` : valeur initiale ou promesse de cette valeur.
- `pipe1`, `pipe2`, etc. : fonctions exécutées séquentiellement. Chacune reçoit la valeur résolue de l’étape précédente.

## Valeur de retour

Retourne une `Promise` de la valeur résolue de la dernière étape. TypeScript vérifie la compatibilité des valeurs résolues entre les étapes. Une exception ou une promesse rejetée interrompt la chaîne et rejette la promesse retournée.

## Exemples complémentaires

### Attendre une opération secondaire

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/asyncPipe/usage.ts-->
```

## Voir aussi

- [DCommon.pipe](/fr/v1/api/lang/common/pipe) : composer immédiatement des transformations synchrones.
- [DCommon.asyncInnerPipe](/fr/v1/api/lang/common/asyncInnerPipe) : composer des étapes asynchrones dans une fonction.
