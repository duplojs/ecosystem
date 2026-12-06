---
title: "DObject.override | référence API Object"
description: "DObject.override remplace certaines propriétés d’un objet par des valeurs compatibles avec son type."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "assign"
  link: "/fr/v1/api/lang/object/assign"
next:
  text: "deepOverride"
  link: "/fr/v1/api/lang/object/deepOverride"
---

# override

`DObject.override` remplace certaines propriétés d’un objet par des valeurs compatibles avec son type.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/override.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function override<
	GenericObject extends object,
>(
	value: NoInfer<
		OverrideParameter<
			GenericObject
		>
	>,
): (
	object: GenericObject,
) => GenericObject;
```

### Signature directe

```ts
export function override<
	GenericObject extends object,
>(
	object: GenericObject,
	value: NoInfer<
		OverrideParameter<
			GenericObject
		>
	>,
): GenericObject;
```

`OverrideParameter` correspond à `Partial<GenericObject>`, sauf si `GenericObject` est une union, auquel cas il vaut `undefined`.

## Paramètres

- `object` : objet source.
- `value` : objet partiel contenant les valeurs de remplacement.

## Valeur de retour

Retourne un nouvel objet de même type que `object`. Une valeur `undefined` dans `value` est ignorée. Si le type de la source est une union, seul `undefined` est accepté comme remplacement.

## Points d’attention

La copie est superficielle. Une propriété imbriquée fournie remplace toute la valeur correspondante. Les objets d’origine ne sont pas modifiés.

## Voir aussi

- [DObject.deepOverride](/fr/v1/api/lang/object/deepOverride) : remplacer des propriétés imbriquées.
