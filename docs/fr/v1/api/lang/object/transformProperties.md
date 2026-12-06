---
title: "DObject.transformProperties | référence API Object"
description: "DObject.transformProperties transforme plusieurs propriétés d’un objet."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "transformProperty"
  link: "/fr/v1/api/lang/object/transformProperty"
next:
  text: "assign"
  link: "/fr/v1/api/lang/object/assign"
---

# transformProperties

`DObject.transformProperties` crée un objet en appliquant une fonction propre à chaque propriété sélectionnée. Les autres propriétés sont conservées.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/transformProperties.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function transformProperties<
	GenericObjectInput extends object,
	GenericTransformObject extends TransformObject<NoInfer<GenericObjectInput>>,
>(
	transformObject: TransformObject<NoInfer<GenericObjectInput>> & GenericTransformObject,
): (
	object: GenericObjectInput,
) => TransformPropertiesOutput<NoInfer<GenericObjectInput>, NoInfer<GenericTransformObject>>;
```

### Signature directe

```ts
export function transformProperties<
	GenericObjectInput extends object,
	GenericTransformObject extends TransformObject<GenericObjectInput>,
>(
	object: GenericObjectInput,
	transformObject: DCommon.FixDeepFunctionInfer<
		TransformObject<GenericObjectInput>,
		GenericTransformObject
	>,
): TransformPropertiesOutput<GenericObjectInput, GenericTransformObject>;
```

### Type auxiliaire

```ts
type TransformObject<GenericObjectInput extends object = object> = {
	[Prop in keyof GenericObjectInput]?: (input: GenericObjectInput[Prop]) => unknown;
};
```

`TransformPropertiesOutput` représente l’objet après les transformations. `FixDeepFunctionInfer` facilite l’inférence des fonctions fournies.

## Paramètres

- `object` : objet source.
- `transformObject` : objet associant chaque clé à transformer à une fonction. Chaque fonction reçoit la valeur de sa propriété et retourne sa nouvelle valeur, sans recevoir l’objet entier.

## Valeur de retour

Retourne un nouvel objet dont chaque propriété transformée porte le type retourné par sa fonction. Les propriétés non transformées conservent leurs types. Si une fonction de transformation est facultative, le type de la valeur initiale reste possible dans le résultat.

## Points d’attention

La copie est superficielle. Les propriétés propres énumérables de l’objet source sont copiées, y compris les symboles, mais les objets imbriqués restent partagés. Les propriétés héritées et non énumérables ne sont pas copiées.

## Voir aussi

- [DObject.transformProperty](/fr/v1/api/lang/object/transformProperty) : transformer une seule propriété.
- [DObject.pick](/fr/v1/api/lang/object/pick) : sélectionner des propriétés.
