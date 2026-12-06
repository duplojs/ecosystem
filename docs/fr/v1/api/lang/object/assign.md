---
title: "DObject.assign | référence API Object"
description: "DObject.assign fusionne les propriétés propres énumérables de deux objets dans un nouvel objet."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "transformProperties"
  link: "/fr/v1/api/lang/object/transformProperties"
next:
  text: "override"
  link: "/fr/v1/api/lang/object/override"
---

# assign

`DObject.assign` fusionne les propriétés propres énumérables de deux objets dans un nouvel objet. En cas de clé commune, la seconde valeur remplace la première, même si son type diffère.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/assign.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function assign<
	GenericObject extends object,
	GenericValue extends Partial<Record<keyof GenericObject, unknown>> & DCommon.AnyObject,
>(
	value: GenericValue,
): (
	object: GenericObject,
) => Assign<GenericObject, GenericValue>;
```

### Signature directe

```ts
export function assign<
	GenericObject extends object,
	GenericValue extends Partial<Record<keyof GenericObject, unknown>> & DCommon.AnyObject,
>(
	object: GenericObject,
	value: GenericValue,
): Assign<GenericObject, GenericValue>;
```

`Assign` conserve les propriétés de la source sauf celles présentes dans `value`, puis ajoute les propriétés de `value`.

## Paramètres

- `object` : objet source.
- `value` : propriétés à ajouter ou à remplacer.

## Valeur de retour

Retourne une copie superficielle combinant les propriétés des deux objets. Le type du résultat conserve les propriétés de `object` absentes de `value` et utilise les types de `value` pour les clés communes.

## Points d’attention

Les objets imbriqués ne sont pas fusionnés. Les références aux valeurs imbriquées sont conservées et les objets d’origine ne sont pas modifiés.

## Voir aussi

- [DObject.override](/fr/v1/api/lang/object/override) : remplacer des valeurs en conservant le type de la source.
