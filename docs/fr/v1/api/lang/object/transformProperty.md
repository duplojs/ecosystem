---
title: "DObject.transformProperty - Référence API Object"
description: "DObject.transformProperty transforme une propriété d’un objet."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "omit"
  link: "/fr/v1/api/lang/object/omit"
next:
  text: "transformProperties"
  link: "/fr/v1/api/lang/object/transformProperties"
---

# transformProperty

`DObject.transformProperty` crée un objet en remplaçant la valeur d’une propriété par le résultat d’une fonction. Les autres propriétés sont conservées.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/transformProperty.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function transformProperty<
	GenericObject extends object,
	GenericKey extends keyof GenericObject,
	GenericNewValue extends unknown,
>(
	key: GenericKey,
	transform: (value: GenericObject[GenericKey]) => GenericNewValue,
): (
	object: GenericObject,
) => TransformPropertyOutput<GenericObject, GenericKey, GenericNewValue>;
```

### Signature directe

```ts
export function transformProperty<
	GenericObject extends object,
	GenericKey extends keyof GenericObject,
	GenericNewValue extends unknown,
>(
	object: GenericObject,
	key: GenericKey,
	transform: (value: GenericObject[GenericKey]) => GenericNewValue,
): TransformPropertyOutput<GenericObject, GenericKey, GenericNewValue>;
```

`TransformPropertyOutput` représente l’objet avec la propriété remplacée par le type retourné.

## Paramètres

- `object` : objet source.
- `key` : clé de la propriété à transformer.
- `transform` : fonction qui reçoit la valeur de cette propriété et retourne sa nouvelle valeur. Elle ne reçoit pas l’objet entier.

## Valeur de retour

Retourne un nouvel objet dont la propriété ciblée porte le type retourné par `transform`. Les autres propriétés conservent leurs types. La propriété ciblée est présente dans le type de sortie, même si elle était facultative à l’entrée.

## Points d’attention

La copie est superficielle. Les propriétés propres énumérables de l’objet source sont copiées, y compris les symboles, mais les objets imbriqués restent partagés. Les propriétés héritées et non énumérables ne sont pas copiées.

## Voir aussi

- [DObject.transformProperties](/fr/v1/api/lang/object/transformProperties) : transformer plusieurs propriétés.
- [DObject.pick](/fr/v1/api/lang/object/pick) : sélectionner des propriétés.
