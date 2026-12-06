---
title: "DKind.parentClass | Créer une classe parente dont les instances portent un kind"
description: "Créer une classe parente dont les instances portent un kind."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createKindIdentifier"
  link: "/fr/v1/api/lang/kind/createKindIdentifier"
next:
  text: "Kind"
  link: "/fr/v1/api/lang/kind/"
---

# parentClass

`DKind.parentClass` crée une classe de base dont chaque instance porte un kind. Elle permet de construire une hiérarchie de classes et de reconnaître ses instances à partir de cette marque.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/kind/parentClass.ts-->
```

## Syntaxe

```ts
export function parentClass<
	GenericKindName extends string,
	GenericParent extends object = never,
>(
	kind: GenericKindName,
	parent?: GenericParent & DCommon.RequireConstructor<GenericParent>,
): KindClass<Handler<Definition<GenericKindName>>, Extract<GenericParent, DCommon.AnyAbstractConstructor>>;

export function parentClass<
	GenericKindHandler extends Handler,
	GenericParent extends object = never,
>(
	kindHandler: GenericKindHandler,
	parent?: GenericParent & DCommon.RequireConstructor<GenericParent>,
): KindClass<GenericKindHandler, Extract<GenericParent, DCommon.AnyAbstractConstructor>>;
```

## Paramètres

- `kind` ou `kindHandler` : nom du kind ou gestionnaire existant. Le gestionnaire permet notamment de préciser le type de sa valeur.
- `parent` : classe parente facultative dont le constructeur reçoit les arguments suivant la valeur du kind.

## Valeur de retour

Retourne une classe dont le premier argument du constructeur est la valeur associée au kind. Les arguments suivants sont transmis au constructeur parent.

La classe retournée reconnaît avec `instanceof` les objets portant la clé du kind. Si un parent est fourni, l'objet doit également satisfaire `instanceof` pour ce parent. Cette reconnaissance vérifie la présence de la clé, pas la validité de sa valeur ni des autres propriétés. Une sous-classe peut avoir ses propres règles de reconnaissance.

## Voir aussi

- [DKind.create](/fr/v1/api/lang/kind/create) : créer un gestionnaire pour associer un kind et sa valeur à un objet.
- [DKind.has](/fr/v1/api/lang/kind/has) : vérifier la présence de tous les kinds demandés.
