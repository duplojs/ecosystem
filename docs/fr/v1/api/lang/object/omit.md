---
title: "DObject.omit | référence API Object"
description: "DObject.omit retire des propriétés d’un objet."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "pick"
  link: "/fr/v1/api/lang/object/pick"
next:
  text: "transformProperty"
  link: "/fr/v1/api/lang/object/transformProperty"
---

# omit

`DObject.omit` construit un objet sans les propriétés sélectionnées. Utilisez-le pour retirer des champs tout en conservant les autres.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/omit.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function omit<
	GenericInput extends object,
	const GenericOmitValue extends OmitValue<GenericInput>,
>(
	omitValue: GenericOmitValue,
): (
	input: GenericInput,
) => OmitOutput<GenericInput, GenericOmitValue>;
```

### Signature directe

```ts
export function omit<
	GenericInput extends object,
	const GenericOmitValue extends OmitValue<GenericInput>,
>(
	input: GenericInput,
	omitValue: GenericOmitValue,
): OmitOutput<GenericInput, GenericOmitValue>;
```

### Type auxiliaire

```ts
type OmitValue<GenericInput extends object> =
	| Partial<Record<keyof GenericInput, boolean>>
	| readonly (keyof GenericInput)[];
```

Le type de retour `OmitOutput` dépend de la sélection, comme décrit ci-dessous.

## Paramètres

- `input` : objet source.
- `omitValue` : tableau de clés à retirer ou objet de sélection. Dans ce dernier, seules les clés associées à `true` sont retirées.

## Valeur de retour

Retourne un nouvel objet avec les propriétés conservées et leurs types. Avec un indicateur de type `boolean` dont la valeur n’est pas connue statiquement, la propriété correspondante devient facultative dans le résultat.

## Points d’attention

La copie est superficielle. Les propriétés propres énumérables de l’objet source sont copiées, y compris les symboles, mais les objets imbriqués restent partagés. Les propriétés héritées et non énumérables ne sont pas copiées.

## Voir aussi

- [DObject.pick](/fr/v1/api/lang/object/pick) : conserver uniquement les propriétés sélectionnées.
