---
title: "DCommon.tap | référence API Common"
description: "DCommon.tap : exécute un traitement secondaire et conserve la valeur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "justExec"
  link: "/fr/v1/api/lang/common/justExec"
next:
  text: "print"
  link: "/fr/v1/api/lang/common/print"
---

# tap

`DCommon.tap` exécute un traitement secondaire avec la valeur courante, puis conserve cette valeur pour la suite. Il permet par exemple de journaliser ou d’enregistrer un état au milieu d’une composition.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/tap/index.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function tap<
	GenericInput extends unknown,
	GenericTapOutput extends unknown,
>(
	theFunction: (input: GenericInput) => GenericTapOutput,
): (input: GenericInput) => (
	GenericTapOutput extends Promise<unknown> ? Promise<GenericInput> : GenericInput
);
```

### Signature directe

```ts
export function tap<
	GenericInput extends unknown,
	GenericTapOutput extends unknown,
>(
	input: GenericInput,
	theFunction: (input: GenericInput) => GenericTapOutput,
): GenericTapOutput extends Promise<unknown> ? Promise<GenericInput> : GenericInput;
```

## Paramètres

- `input` : valeur transmise au traitement secondaire.
- `theFunction` : traitement appelé une fois avec cette valeur. Son résultat est ignoré.

## Valeur de retour

Retourne l’entrée avec son type et sa référence conservés. Si le traitement retourne une `Promise`, retourne une promesse de l’entrée après sa résolution. Les erreurs et rejets se propagent. Le traitement peut lui-même modifier un objet reçu.

## Exemples complémentaires

### Attendre un traitement secondaire

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/tap/usage.ts-->
```

## Voir aussi

- [DCommon.print](/fr/v1/api/lang/common/print) : afficher avec des options.
- [DCommon.asyncPipe](/fr/v1/api/lang/common/asyncPipe) : attendre les étapes d’une composition.
