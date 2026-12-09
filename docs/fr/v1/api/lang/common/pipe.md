---
title: "DCommon.pipe | référence API Common"
description: "DCommon.pipe : enchaîne des transformations sur une valeur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Common"
  link: "/fr/v1/api/lang/common/"
next:
  text: "asyncPipe"
  link: "/fr/v1/api/lang/common/asyncPipe"
---

# pipe

`DCommon.pipe` applique des transformations successives à une valeur, de gauche à droite. Chaque étape reçoit le résultat de la précédente. Les formes curifiées des fonctions DuploJS permettent de configurer une opération directement dans cette chaîne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/pipe/index.ts-->
```

## Syntaxe

Cette signature montre la surcharge à deux étapes. Les surcharges acceptent de une à quinze étapes et vérifient chaque enchaînement.

```ts
export function pipe<
	const GenericInput extends unknown,
	const GenericOutputPipe1 extends unknown,
	const GenericOutputPipe2 extends unknown,
>(
	input: GenericInput,
	pipe1: (input: GenericInput) => GenericOutputPipe1,
	pipe2: (input: GenericOutputPipe1) => GenericOutputPipe2,
): BreakGenericLink<GenericOutputPipe2>;
```

`BreakGenericLink` conserve le type du résultat tout en rompant son lien générique avec la composition.

## Paramètres

- `input` : valeur initiale.
- `pipe1`, `pipe2`, etc. : fonctions exécutées dans l’ordre. La première reçoit `input`, chaque autre reçoit le résultat de la précédente.

## Valeur de retour

Retourne le résultat de la dernière étape. TypeScript vérifie la compatibilité entre chaque sortie et l’entrée suivante et infère le type final. `pipe` n’attend pas les promesses et ne s’arrête pas automatiquement sur un résultat `Either`.

## Exemples complémentaires

### Composer des opérations sur un tableau

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/pipe/usage.ts-->
```

## Voir aussi

- [DCommon.asyncPipe](/fr/v1/api/lang/common/asyncPipe) : attendre les étapes d’une composition.
- [DCommon.innerPipe](/fr/v1/api/lang/common/innerPipe) : composer des étapes dans une fonction.
