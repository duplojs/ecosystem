---
title: "DString.isIn - Référence API String"
description: "DString.isIn vérifie qu’une chaîne appartient à une collection de valeurs autorisées."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isTrimmed"
  link: "/fr/v1/api/lang/string/isTrimmed"
next:
  text: "isKeyof"
  link: "/fr/v1/api/lang/string/isKeyof"
---

# isIn

`DString.isIn` vérifie qu’une chaîne appartient à une collection de valeurs autorisées.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/isIn.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function isIn<
	GenericValue extends string,
>(
	array: readonly (GenericValue | string)[],
): (
	string: string,
) => string is GenericValue;
```

### Signature directe

```ts
export function isIn<
	GenericValue extends string,
>(
	string: string,
	array: readonly (GenericValue | string)[],
): string is GenericValue;
```

## Paramètres

- `string` : chaîne à rechercher.
- `array` : collection des valeurs autorisées.

## Valeur de retour

Retourne `true` si `array` contient exactement la chaîne. Dans la branche vraie, le type est réduit à l’union des valeurs de la collection lorsque celles-ci sont connues de TypeScript.

## Voir aussi

- [DString.isKeyof](/fr/v1/api/lang/string/isKeyof) : vérifier une clé d’objet.
