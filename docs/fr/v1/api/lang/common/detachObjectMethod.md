---
title: "DCommon.detachObjectMethod | référence API Common"
description: "DCommon.detachObjectMethod lie une méthode à son objet pour la transmettre."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createFormData"
  link: "/fr/v1/api/lang/common/createFormData"
next:
  text: "createInterpolation"
  link: "/fr/v1/api/lang/common/createInterpolation"
---

# detachObjectMethod

`DCommon.detachObjectMethod` lie une méthode à son objet pour conserver son `this` lorsqu’elle est transmise comme fonction, par exemple dans une composition.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/detachObjectMethod.ts-->
```

## Syntaxe

```ts
export function detachObjectMethod<
	GenericObject extends object,
	GenericMethod extends keyof GenericObject,
>(
	object: GenericObject,
	method: GenericMethod & DObject.GetPropsWithValueExtends<GenericObject, AnyFunction>,
): GenericObject[GenericMethod];
```

## Paramètres

- `object` : objet qui fournit le contexte de la méthode.
- `method` : clé d’une propriété fonction de cet objet.

## Valeur de retour

Retourne la méthode liée à `object`, avec le type de la propriété d’origine. Les arguments et la valeur de retour restent ceux de la méthode.

## Points d’attention

La fonction est liée avec `bind` à l’objet lui-même, sans copier son état. Les modifications ultérieures de l’objet sont visibles par la méthode. Une référence de méthode extraite sans liaison peut perdre son contexte `this`.

## Voir aussi

- [DCommon.pipe](/fr/v1/api/lang/common/pipe) : composer la méthode liée avec d’autres opérations.
