---
title: "DKind.hasSome | Vérifier la présence d’au moins un des kinds demandés"
description: "Vérifier la présence d’au moins un des kinds demandés."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "has"
  link: "/fr/v1/api/lang/kind/has"
next:
  text: "createKindIdentifier"
  link: "/fr/v1/api/lang/kind/createKindIdentifier"
---

# hasSome

`DKind.hasSome` vérifie qu'une entrée porte au moins un des kinds demandés. Il sélectionne les variantes compatibles avec l'un ou l'autre de ces kinds dans une union connue.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/kind/hasSome.ts-->
```

## Syntaxe

Les signatures suivantes sont synthétiques. `KindsUnion` représente le calcul des kinds fournis et ne désigne pas un type exporté. Les contraintes et le prédicat conservent les mêmes garanties que les déclarations complètes.

### Signature curifiée

```ts
export function hasSome<
	GenericInput,
	const GenericKindHandlers extends DCommon.AnyTuple<Handler>,
>(
	kinds: GenericKindHandlers,
): (input: GenericInput) => input is Extract<GenericInput, KindsUnion<GenericKindHandlers>>;
```

### Signature directe

```ts
export function hasSome<
	GenericInput,
	const GenericKindHandlers extends DCommon.AnyTuple<Handler>,
>(
	input: GenericInput,
	kinds: GenericKindHandlers,
): input is Extract<GenericInput, KindsUnion<GenericKindHandlers>>;
```

## Paramètres

- `input` : valeur à examiner, passée directement ou à la fonction retournée.
- `kinds` : tableau de gestionnaires dont au moins une clé doit être présente.

## Valeur de retour

Retourne `true` dès qu'un gestionnaire reconnaît l'entrée, sinon `false`. Un tableau vide retourne `false`. Chaque vérification porte sur la présence de la clé, y compris héritée, sans validation de sa valeur.

Dans la branche vraie, TypeScript conserve les variantes de l'entrée compatibles avec au moins un kind. Cette sélection dépend du type déclaré de l'entrée et ne construit pas un type complet à partir d'une valeur `unknown`.

## Voir aussi

- [DKind.has](/fr/v1/api/lang/kind/has) : vérifier la présence de tous les kinds demandés.
- [DKind.create](/fr/v1/api/lang/kind/create) : créer un gestionnaire pour associer un kind et sa valeur à un objet.
