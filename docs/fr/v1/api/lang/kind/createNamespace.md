---
title: "DKind.createNamespace | Créer des kinds regroupés dans un espace de noms"
description: "Créer des kinds regroupés dans un espace de noms."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "create"
  link: "/fr/v1/api/lang/kind/create"
next:
  text: "isRuntimeKey"
  link: "/fr/v1/api/lang/kind/isRuntimeKey"
---

# createNamespace

`DKind.createNamespace` crée une fabrique de gestionnaires qui partagent un espace de noms. Elle aide à distinguer des kinds de même nom définis dans des bibliothèques ou domaines différents.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/kind/createNamespace.ts-->
```

## Syntaxe

```ts
export function createNamespace<
	GenericNamespace extends string,
>(
	namespace: GenericNamespace & DString.ForbiddenContain<GenericNamespace, ForbiddenKindNameCharacter>,
): <
	GenericName extends string,
	GenericKindValue extends unknown = unknown,
>(
	name: GenericName & DString.ForbiddenContain<GenericName, ForbiddenKindNameCharacter>,
) => Handler<Definition<`@${GenericNamespace}/${GenericName}`, GenericKindValue>>;
```

## Paramètres

- `namespace` : nom de l'espace de noms, sans `@` ni `/`. La fabrique retournée reçoit un nom soumis à la même restriction.
- `GenericKindValue` : type facultatif de la valeur associée au kind, à fournir avec le type littéral du nom lors de l'appel de la fabrique.

## Valeur de retour

Retourne une fonction qui crée un gestionnaire par nom. Pour l'espace `orders` et le nom `status`, la clé runtime est `@duplojs/lang/kind/@orders/status`. Les restrictions sur les noms sont statiques et ne constituent pas une validation à l'exécution.

## Voir aussi

- [DKind.create](/fr/v1/api/lang/kind/create) : créer un gestionnaire pour associer un kind et sa valeur à un objet.
- [DKind.isRuntimeKey](/fr/v1/api/lang/kind/isRuntimeKey) : reconnaître le préfixe d’une clé de kind à l’exécution.
