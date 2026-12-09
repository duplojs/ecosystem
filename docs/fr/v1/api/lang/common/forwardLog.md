---
title: "DCommon.forwardLog | référence API Common"
description: "DCommon.forwardLog : affiche une valeur avec console.log et la retourne."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "print"
  link: "/fr/v1/api/lang/common/print"
next:
  text: "equal"
  link: "/fr/v1/api/lang/common/equal"
---

# forwardLog

`DCommon.forwardLog` affiche une valeur avec `console.log` puis la retourne inchangée. Il permet d’observer une valeur au milieu d’une composition.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/forwardLog.ts-->
```

## Syntaxe

```ts
export function forwardLog<
	const GenericInput extends unknown,
>(input: GenericInput): GenericInput;
```

## Paramètres

- `input` : valeur à afficher et à transmettre.

## Valeur de retour

Retourne `input` avec son type et sa référence d’origine.

## Voir aussi

- [DCommon.print](/fr/v1/api/lang/common/print) : afficher avec des options.
- [DCommon.tap](/fr/v1/api/lang/common/tap) : exécuter un traitement secondaire.
