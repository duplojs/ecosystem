---
title: "DCommon.pipeCall | référence API Common"
description: "DCommon.pipeCall : adapte une fonction pour son inférence dans une composition."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "prepareAsyncPipe"
  link: "/fr/v1/api/lang/common/prepareAsyncPipe"
next:
  text: "forward"
  link: "/fr/v1/api/lang/common/forward"
---

# pipeCall

`DCommon.pipeCall` adapte une fonction unaire à une étape de composition en contrôlant l’inférence de son entrée et de sa sortie. Il aide à utiliser une fonction non générique lorsque son inférence dans un pipe nécessite cette adaptation.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/pipeCall.ts-->
```

## Syntaxe

```ts
export function pipeCall<
	GenericInput extends unknown,
	GenericOutput extends unknown,
>(
	callback: (input: NoInfer<GenericInput>) => GenericOutput,
): (input: GenericInput) => NoInfer<GenericOutput>;
```

## Paramètres

- `callback` : fonction à adapter, appelée avec la valeur reçue par la fonction retournée.

## Valeur de retour

Retourne une fonction qui transmet son entrée à `callback` et retourne son résultat. `NoInfer` contrôle les points d’inférence sans modifier le comportement à l’exécution.

## Voir aussi

- [DCommon.pipe](/fr/v1/api/lang/common/pipe) : composer immédiatement des transformations synchrones.
- [DCommon.innerPipe](/fr/v1/api/lang/common/innerPipe) : composer des étapes dans une fonction.
