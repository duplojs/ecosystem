---
title: "DString.concat - Référence API String"
description: "DString.concat ajoute une ou plusieurs chaînes à la fin d’une chaîne initiale, dans l’ordre fourni, sans séparateur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "pop"
  link: "/fr/v1/api/lang/string/pop"
next:
  text: "prepend"
  link: "/fr/v1/api/lang/string/prepend"
---

# concat

`DString.concat` ajoute une ou plusieurs chaînes à la fin d’une chaîne initiale, dans l’ordre fourni, sans séparateur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/concat.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function concat<
	GenericString extends string,
	GenericElement extends string,
>(
	element: GenericElement,
): (
	string: GenericString,
) => DCommon.BreakGenericLink<
	ConcatOutput<GenericString, GenericElement>
>;
```

### Signature directe

```ts
export function concat<
	GenericString extends string,
	GenericElement extends string,
	GenericElementsRest extends readonly string[],
>(
	string: GenericString,
	element: GenericElement,
	...elementsRest: GenericElementsRest
): DCommon.BreakGenericLink<
	ConcatOutput<GenericString, GenericElement, GenericElementsRest>
>;
```

`ConcatOutput` désigne le type de retour calculé et `DCommon.BreakGenericLink` sa forme exposée. Leurs garanties sont décrites ci-dessous.

## Paramètres

- `string` : chaîne initiale.
- `element` : première chaîne ajoutée. La forme curifiée ne prend que cet élément.
- `elementsRest` : autres chaînes ajoutées dans l’ordre, uniquement dans la forme directe.

## Valeur de retour

Retourne la chaîne initiale suivie des éléments ajoutés. Pour des littéraux connus, le type peut représenter le texte obtenu. La contrainte de longueur minimale de `string` est conservée lorsque le type ne peut pas déduire le résultat littéral. Les contraintes des éléments ajoutés ne sont pas cumulées.

## Voir aussi

- [DString.prepend](/fr/v1/api/lang/string/prepend) : ajouter du texte au début.
- [DString.join](/fr/v1/api/lang/string/join) : assembler les éléments d’un tableau avec un séparateur.
