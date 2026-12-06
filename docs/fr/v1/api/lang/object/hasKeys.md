---
title: "DObject.hasKeys | référence API Object"
description: "DObject.hasKeys vérifie que des propriétés sont définies d’un objet."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "countKeys"
  link: "/fr/v1/api/lang/object/countKeys"
next:
  text: "discriminate"
  link: "/fr/v1/api/lang/object/discriminate"
---

# hasKeys

`DObject.hasKeys` vérifie que toutes les propriétés indiquées ont une valeur différente de `undefined`. En cas de succès, TypeScript les considère comme obligatoires.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/hasKeys.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function hasKeys<
	GenericObject extends object,
	GenericKeys extends keyof GenericObject,
>(
	keys: GenericKeys | readonly GenericKeys[],
): (
	partialObject: GenericObject,
) => partialObject is RequiredKeys<GenericObject, NoInfer<GenericKeys>>;
```

### Signature directe

```ts
export function hasKeys<
	GenericObject extends object,
	GenericKeys extends keyof GenericObject,
>(
	partialObject: GenericObject,
	keys: GenericKeys | readonly GenericKeys[],
): partialObject is RequiredKeys<GenericObject, NoInfer<GenericKeys>>;
```

`RequiredKeys` rend les clés sélectionnées obligatoires en conservant les autres propriétés.

## Paramètres

- `partialObject` : objet à vérifier.
- `keys` : clé ou tableau de clés de l’objet à vérifier. Un tableau vide réussit toujours.

## Valeur de retour

Retourne `true` si toutes les valeurs lues diffèrent de `undefined`, sinon `false`. Dans la branche positive, les clés sélectionnées deviennent obligatoires dans le type. Une valeur `null` est acceptée. La lecture inclut les propriétés héritées.

## Voir aussi

- [DObject.discriminate](/fr/v1/api/lang/object/discriminate) : tester la valeur d’une propriété avec un prédicat.
- [DObject.getProperty](/fr/v1/api/lang/object/getProperty) : lire une propriété.
