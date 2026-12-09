---
title: "DObject.pick - Référence API Object"
description: "DObject.pick sélectionne des propriétés d’un objet."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isSimple"
  link: "/fr/v1/api/lang/object/isSimple"
next:
  text: "omit"
  link: "/fr/v1/api/lang/object/omit"
---

# pick

`DObject.pick` construit un objet contenant uniquement les propriétés sélectionnées. Utilisez-le pour exposer explicitement les champs nécessaires.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/pick.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function pick<
	GenericInput extends object,
	const GenericPickValue extends PickValue<GenericInput>,
>(
	pickValue: GenericPickValue,
): (
	input: GenericInput,
) => PickOutput<GenericInput, GenericPickValue>;
```

### Signature directe

```ts
export function pick<
	GenericInput extends object,
	const GenericPickValue extends PickValue<GenericInput>,
>(
	input: GenericInput,
	pickValue: GenericPickValue,
): PickOutput<GenericInput, GenericPickValue>;
```

### Type auxiliaire

```ts
type PickValue<GenericInput extends object> =
	| Partial<Record<keyof GenericInput, boolean>>
	| readonly (keyof GenericInput)[];
```

Le type de retour `PickOutput` dépend de la sélection, comme décrit ci-dessous.

## Paramètres

- `input` : objet source.
- `pickValue` : tableau de clés à conserver ou objet de sélection. Dans ce dernier, seules les clés associées à `true` sont retenues.

## Valeur de retour

Retourne un nouvel objet avec les propriétés retenues et leurs types. Avec un indicateur de type `boolean` dont la valeur n’est pas connue statiquement, la propriété correspondante devient facultative dans le résultat.

## Points d’attention

La copie est superficielle. Les propriétés propres énumérables de l’objet source sont copiées, y compris les symboles, mais les objets imbriqués restent partagés. Les propriétés héritées et non énumérables ne sont pas copiées.

## Voir aussi

- [DObject.omit](/fr/v1/api/lang/object/omit) : retirer les propriétés sélectionnées.
- [DObject.transformProperties](/fr/v1/api/lang/object/transformProperties) : transformer plusieurs propriétés.
