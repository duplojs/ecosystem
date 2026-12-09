---
title: "DCommon.createFormData | référence API Common"
description: "DCommon.createFormData construit une FormData à partir de valeurs structurées."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createBuilder"
  link: "/fr/v1/api/lang/common/createBuilder"
next:
  text: "detachObjectMethod"
  link: "/fr/v1/api/lang/common/detachObjectMethod"
---

# createFormData

`DCommon.createFormData` prépare une `FormData` à partir d’un objet, notamment pour transmettre des champs et des fichiers dans une requête.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/createFormData.ts-->
```

## Syntaxe

```ts
export function createFormData<
	GenericValues extends Record<string, EligibleFormDataValue>,
>(
	inputValues: GenericValues,
): TheFormData<GenericValues>;
```

## Paramètres

- `inputValues` : objet contenant des chaînes, nombres, booléens, fichiers, valeurs Chrono, contraintes, `null`, `undefined`, objets ou tableaux de ces valeurs.

## Valeur de retour

Retourne une instance de `TheFormData`, sous-classe de `FormData`. Sa propriété `inputValues` conserve la référence et le type de l’objet initial.

## Points d’attention

Les chemins imbriqués utilisent le séparateur `/*\` et les indices de tableau sont entre crochets. Les nombres, booléens et valeurs Chrono sont convertis avec `toString()`, `null` devient la chaîne `null` et `undefined` est omis. Les fichiers sont transmis comme fichiers. Les objets et tableaux vides ne produisent aucune entrée. L’environnement doit fournir `FormData` et `File`.

## Voir aussi

- [DCommon.toJSON](/fr/v1/api/lang/common/toJSON) : obtenir une autre représentation des valeurs.
