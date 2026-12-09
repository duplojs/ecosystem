---
title: "DString.isKeyof - Référence API String"
description: "DString.isKeyof vérifie qu’une clé est présente dans un objet."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isIn"
  link: "/fr/v1/api/lang/string/isIn"
next:
  text: "isNumber"
  link: "/fr/v1/api/lang/string/isNumber"
---

# isKeyof

`DString.isKeyof` vérifie qu’une clé est présente dans un objet.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/isKeyof.ts-->
```

Après la vérification, `key` est réduite aux clés `"draft"` et `"published"`. Cette information permet de lire `labels[key]` sans erreur de typage.

## Syntaxe

### Signature curifiée

```ts
export function isKeyof<
	GenericObject extends object,
	GenericKey extends DCommon.ObjectKey,
>(
	object: GenericObject,
): (
	key: GenericKey,
) => key is keyof GenericObject & GenericKey;
```

### Signature directe

```ts
export function isKeyof<
	GenericObject extends object,
	GenericKey extends DCommon.ObjectKey,
>(
	key: GenericKey,
	object: GenericObject,
): key is keyof GenericObject & GenericKey;
```

Les propriétés héritées des prototypes personnalisés sont acceptées. Les propriétés provenant uniquement de `Object.prototype` sont exclues. Le type TypeScript d’un objet étant effacé au runtime, cette vérification reste une approximation de `keyof`.

## Paramètres

- `key` : clé à vérifier, de type chaîne, nombre ou symbole.
- `object` : objet dans lequel rechercher la clé.

## Valeur de retour

Retourne `true` si la clé est présente. La branche vraie réduit son type à l’intersection avec les clés connues de l’objet, ce qui permet notamment d’accéder à une propriété.

## Voir aussi

- [DString.isIn](/fr/v1/api/lang/string/isIn) : vérifier une valeur dans une collection.
