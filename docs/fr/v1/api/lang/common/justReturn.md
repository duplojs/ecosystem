---
title: "DCommon.justReturn | référence API Common"
description: "DCommon.justReturn : retourne une valeur prédéfinie en ignorant l’entrée."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "forward"
  link: "/fr/v1/api/lang/common/forward"
next:
  text: "justExec"
  link: "/fr/v1/api/lang/common/justExec"
---

# justReturn

`DCommon.justReturn` fournit une valeur prédéfinie en ignorant l’entrée. Sa forme curifiée crée une fonction utilisable comme étape ou comme branche d’une composition.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/justReturn.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function justReturn<
	GenericInput extends unknown,
	GenericValue extends AnyValue,
>(value: GenericValue): (input: GenericInput) => GenericValue;
```

### Signature directe

```ts
export function justReturn<
	GenericInput extends unknown,
	GenericValue extends AnyValue,
>(input: GenericInput, value: GenericValue): GenericValue;
```

`AnyValue` couvre les valeurs JavaScript, notamment les fonctions, objets et valeurs primitives.

## Paramètres

- `input` : entrée ignorée dans la forme directe ou par la fonction retournée.
- `value` : valeur déjà calculée à retourner.

## Valeur de retour

La forme directe retourne `value`. La forme curifiée retourne une fonction qui ignore son argument et retourne cette même valeur à chaque appel. Une valeur objet conserve sa référence et une promesse n’est pas attendue.

## Voir aussi

- [DCommon.forward](/fr/v1/api/lang/common/forward) : transmettre une valeur inchangée.
- [DCommon.when](/fr/v1/api/lang/common/when) : appliquer une transformation sous condition.
