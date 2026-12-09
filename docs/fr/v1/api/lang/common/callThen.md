---
title: "DCommon.callThen | référence API Common"
description: "DCommon.callThen applique une transformation à une valeur immédiate ou à une promesse, avec une gestion optionnelle des erreurs."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "loopAccumulatorFrom"
  link: "/fr/v1/api/lang/common/loopAccumulatorFrom"
next:
  text: "promiseAll"
  link: "/fr/v1/api/lang/common/promiseAll"
---

# callThen

`DCommon.callThen` applique une transformation à une valeur immédiate ou à une promesse, avec une gestion optionnelle des erreurs.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/callThen.ts-->
```

## Syntaxe

```ts
export function callThen<
	GenericInput extends unknown,
	GenericOutput extends unknown,
>(
	input: GenericInput,
	theFunction: (result: Awaited<GenericInput>) => GenericOutput,
	catchFunction?: undefined,
): CallThenResult<GenericInput, GenericOutput, never>;

export function callThen<
	GenericInput extends MayBeGetter<unknown>,
	GenericOutput extends unknown,
	GenericOutputCatch extends unknown,
>(
	input: GenericInput & NoInfer<RequireCallThenInput<GenericInput>>,
	theFunction: (result: Awaited<UnwrapGetter<GenericInput>>) => GenericOutput,
	catchFunction: (error: unknown) => GenericOutputCatch,
): CallThenCatchResult<GenericInput, GenericOutput, GenericOutputCatch>;
```

## Paramètres

- `input` : valeur ou promesse. Avec `catchFunction`, peut aussi être une fonction sans paramètre produisant cette valeur.
- `theFunction` : transformation appelée avec la valeur immédiate ou résolue.
- `catchFunction` : fonction facultative recevant l’erreur et produisant une valeur de remplacement.

## Valeur de retour

Retourne le résultat de la transformation ou celui du gestionnaire d’erreur. Une promesse en entrée produit une promesse. Avec un getter, une exception synchrone peut produire directement la valeur de remplacement, même si le getter retourne normalement une promesse.

Sans gestionnaire, une fonction en entrée est transmise comme valeur et n’est pas appelée. Avec gestionnaire, les exceptions synchrones et les rejets de la chaîne issue d’une promesse en entrée sont capturés. Si l’entrée est immédiate et que la transformation retourne une promesse rejetée, ce rejet n’est pas capturé.

## Voir aussi

- [DCommon.asyncPipe](/fr/v1/api/lang/common/asyncPipe) : enchaîner des transformations en attendant leurs résultats.
