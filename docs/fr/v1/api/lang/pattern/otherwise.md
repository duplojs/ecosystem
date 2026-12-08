---
title: "DPattern.otherwise | traiter les cas restants"
description: "Terminer un traitement avec une branche de repli grâce à DPattern.otherwise."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "exhaustive"
  link: "/fr/v1/api/lang/pattern/exhaustive"
next:
  text: "matchWithString"
  link: "/fr/v1/api/lang/pattern/matchWithString"
---

# otherwise

`DPattern.otherwise` termine un traitement en appliquant une fonction de repli à toute valeur que les branches précédentes n'ont pas traitée. Si une branche a déjà produit un `PatternResult`, il extrait sa valeur sans appeler le repli.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/otherwise/index.ts-->
```

Les branches sélectionnent `ready` et `pending`. Le callback de `otherwise` reçoit les deux possibilités restantes, `failed` et `cancelled`. Le résultat final est une union des nombres retournés par les branches et de la chaîne produite par le repli.

## Syntaxe

### Signature curifiée

```ts
export function otherwise<
	GenericInput extends DCommon.AnyValue,
	GenericInputValue extends Exclude<GenericInput, PatternResult>,
	GenericInputPatternResult extends Extract<GenericInput, PatternResult>,
	GenericOutput extends DCommon.AnyValue,
>(
	theFunction: (rest: GenericInputValue) => GenericOutput,
): (
	input: GenericInput | GenericInputPatternResult | GenericInputValue,
) => GenericOutput | DKind.GetValue<typeof patternResultKind, GenericInputPatternResult>;
```

### Signature directe

```ts
export function otherwise<
	GenericInput extends DCommon.AnyValue,
	GenericInputValue extends Exclude<GenericInput, PatternResult>,
	GenericInputPatternResult extends Extract<GenericInput, PatternResult>,
	GenericOutput extends DCommon.AnyValue,
>(
	input: GenericInput | GenericInputPatternResult | GenericInputValue,
	theFunction: (rest: GenericInputValue) => GenericOutput,
): GenericOutput | DKind.GetValue<typeof patternResultKind, GenericInputPatternResult>;
```

## Paramètres

- `input` : valeur restante ou `PatternResult` issu d'une branche précédente. Dans la forme curifiée, elle est transmise à la fonction retournée.
- `theFunction` : fonction appelée avec la valeur restante lorsqu'elle n'est pas un `PatternResult`. Son type de paramètre exclut les cas que TypeScript a pu identifier comme déjà traités.

## Valeur de retour

Retourne la valeur extraite du `PatternResult` ou le résultat du callback de repli. Le type inféré est l'union des types de retour des branches précédentes et de celui du repli.

Les possibilités du callback dépendent des discriminations reconnues par TypeScript. Un prédicat qui retourne seulement `boolean` peut laisser dans ce type des valeurs qu'il traite pourtant à l'exécution.

## Points d'attention

Le repli convient lorsqu'une même action est acceptable pour tous les cas restants, y compris une nouvelle variante ajoutée plus tard à l'union. Si chaque variante doit faire l'objet d'une décision explicite et qu'une nouvelle variante doit provoquer une erreur de typage, utiliser plutôt `exhaustive` après avoir traité chaque cas.

## Voir aussi

- [DPattern.exhaustive](/fr/v1/api/lang/pattern/exhaustive) : exiger que toutes les possibilités soient traitées avant de finaliser.
- [DPattern.match](/fr/v1/api/lang/pattern/match) : sélectionner des cas avant le repli.
