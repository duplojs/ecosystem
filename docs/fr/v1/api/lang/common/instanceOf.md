---
title: "DCommon.instanceOf | référence API Common"
description: "DCommon.instanceOf : vérifie si une valeur est une instance d’un constructeur ou de l’un des constructeurs fournis."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isType"
  link: "/fr/v1/api/lang/common/isType"
next:
  text: "truthy"
  link: "/fr/v1/api/lang/common/truthy"
---

# instanceOf

`DCommon.instanceOf` vérifie si une valeur est une instance d’un constructeur ou de l’un des constructeurs fournis.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/instanceOf.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function instanceOf<
	GenericInput extends unknown,
	GenericConstructor extends AnyConstructor,
>(
	valueConstructor: GenericConstructor | GenericConstructor[],
): (input: GenericInput) => input is Extract<GenericInput, InstanceType<GenericConstructor>>;
```

### Signature directe

```ts
export function instanceOf<
	GenericInput extends unknown,
	GenericConstructor extends AnyConstructor,
>(
	input: GenericInput,
	valueConstructor: GenericConstructor | GenericConstructor[],
): input is Extract<GenericInput, InstanceType<GenericConstructor>>;
```

## Paramètres

- `input` : valeur à vérifier.
- `valueConstructor` : constructeur ou tableau de constructeurs à tester.

## Valeur de retour

Retourne `true` si au moins un test `instanceof` réussit. La forme curifiée retourne un prédicat. Dans la branche positive, le type est extrait de l’union d’entrée selon les types d’instance des constructeurs.

## Points d’attention

Le test utilise l’opérateur JavaScript `instanceof` et suit ses règles sur les prototypes.

## Voir aussi

- [DCommon.isType](/fr/v1/api/lang/common/isType) : tester une catégorie de valeur.
