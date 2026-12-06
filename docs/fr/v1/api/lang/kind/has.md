---
title: "DKind.has | Vérifier la présence de tous les kinds demandés"
description: "Vérifier la présence de tous les kinds demandés."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isRuntimeKey"
  link: "/fr/v1/api/lang/kind/isRuntimeKey"
next:
  text: "hasSome"
  link: "/fr/v1/api/lang/kind/hasSome"
---

# has

`DKind.has` vérifie qu'une entrée porte tous les kinds demandés. Il permet de sélectionner, dans une union de types connus, les variantes qui possèdent ces marques ensemble.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/kind/has.ts-->
```

## Syntaxe

Les signatures suivantes sont synthétiques. `KindsIntersection` représente le calcul des kinds fournis et ne désigne pas un type exporté. Les contraintes et le prédicat conservent les mêmes garanties que les déclarations complètes.

### Signature curifiée

```ts
export function has<
	GenericInput,
	const GenericKindHandlers extends DCommon.AnyTuple<Handler>,
>(
	kinds: GenericKindHandlers,
): (input: GenericInput) => input is Extract<GenericInput, KindsIntersection<GenericKindHandlers>>;
```

### Signature directe

```ts
export function has<
	GenericInput,
	const GenericKindHandlers extends DCommon.AnyTuple<Handler>,
>(
	input: GenericInput,
	kinds: GenericKindHandlers,
): input is Extract<GenericInput, KindsIntersection<GenericKindHandlers>>;
```

## Paramètres

- `input` : valeur à examiner, passée directement ou à la fonction retournée.
- `kinds` : tableau de gestionnaires dont toutes les clés doivent être présentes.

## Valeur de retour

Retourne `true` si chaque gestionnaire reconnaît l'entrée, sinon `false`. Un tableau vide retourne `true`. Chaque vérification porte sur la présence de la clé, y compris héritée, sans validation de sa valeur.

Dans la branche vraie, TypeScript conserve les variantes de l'entrée compatibles avec tous les kinds. Cette sélection dépend du type déclaré de l'entrée et ne construit pas un type complet à partir d'une valeur `unknown`.

## Voir aussi

- [DKind.hasSome](/fr/v1/api/lang/kind/hasSome) : vérifier la présence d’au moins un des kinds demandés.
- [DKind.createKindIdentifier](/fr/v1/api/lang/kind/createKindIdentifier) : créer un prédicat adapté à une famille de types et à ses variantes.
