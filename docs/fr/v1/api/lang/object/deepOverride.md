---
title: "DObject.deepOverride - Référence API Object"
description: "DObject.deepOverride remplace récursivement des valeurs dans un objet en conservant les propriétés imbriquées non fournies."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "override"
  link: "/fr/v1/api/lang/object/override"
next:
  text: "to"
  link: "/fr/v1/api/lang/object/to"
---

# deepOverride

`DObject.deepOverride` remplace récursivement des valeurs dans un objet en conservant les propriétés imbriquées non fournies.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/deepOverride.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function deepOverride<
	GenericObject extends object,
>(
	value: NoInfer<DeepOverrideParameter<GenericObject>>,
): (
	object: GenericObject,
) => GenericObject;
```

### Signature directe

```ts
export function deepOverride<
	GenericObject extends object,
>(
	object: GenericObject,
	value: NoInfer<DeepOverrideParameter<GenericObject>>,
): GenericObject;
```

`DeepOverrideParameter` décrit les remplacements compatibles, récursivement pour les objets et tableaux. Les contraintes et les unions peuvent restreindre les remplacements autorisés.

## Paramètres

- `object` : objet source.
- `value` : valeurs de remplacement compatibles avec la structure et les types de la source.

## Valeur de retour

Retourne une valeur de même type que `object`. Les valeurs `undefined` sont ignorées. Les objets simples sont parcourus récursivement et les tableaux sont remplacés indice par indice, dans la limite de leur longueur commune.

## Points d’attention

Les tableaux de remplacement ne prolongent pas le tableau source. Si une valeur à fusionner est un objet simple ou un tableau et que la valeur source correspondante ne l’est pas, la valeur source est conservée. Les autres valeurs définies sont remplacées directement. Les branches non modifiées peuvent rester partagées. Les objets d’origine ne sont pas modifiés.

## Voir aussi

- [DObject.override](/fr/v1/api/lang/object/override) : remplacer seulement des propriétés directes.
