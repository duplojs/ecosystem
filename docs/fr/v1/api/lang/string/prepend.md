---
title: "DString.prepend | référence API String"
description: "DString.prepend ajoute une ou plusieurs chaînes avant une chaîne initiale. Les éléments ajoutés gardent l’ordre dans lequel ils sont fournis, sans séparateur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "concat"
  link: "/fr/v1/api/lang/string/concat"
next:
  text: "join"
  link: "/fr/v1/api/lang/string/join"
---

# prepend

`DString.prepend` ajoute une ou plusieurs chaînes avant une chaîne initiale. Les éléments ajoutés gardent l’ordre dans lequel ils sont fournis, sans séparateur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/prepend.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function prepend<
	GenericString extends string,
	GenericElement extends string,
>(
	element: GenericElement,
): (
	string: GenericString,
) => PrependOutput<GenericString, GenericElement>;
```

### Signature directe

```ts
export function prepend<
	GenericString extends string,
	GenericElement extends string,
	GenericElementsRest extends readonly string[],
>(
	string: GenericString,
	element: GenericElement,
	...elementsRest: GenericElementsRest
): PrependOutput<GenericString, GenericElement, GenericElementsRest>;
```

`PrependOutput` désigne le type de retour calculé. Ses garanties sont décrites ci-dessous.

## Paramètres

- `string` : chaîne initiale, placée après les éléments ajoutés.
- `element` : première chaîne ajoutée. La forme curifiée ne prend que cet élément.
- `elementsRest` : autres chaînes ajoutées dans l’ordre, uniquement dans la forme directe.

## Valeur de retour

Retourne les éléments ajoutés suivis de la chaîne initiale. Pour des littéraux connus, le type peut représenter le texte obtenu. La contrainte de longueur minimale de `string` est conservée lorsque le type ne peut pas déduire le résultat littéral. Les contraintes des éléments ajoutés ne sont pas cumulées.

## Voir aussi

- [DString.concat](/fr/v1/api/lang/string/concat) : ajouter du texte à la fin.
- [DString.join](/fr/v1/api/lang/string/join) : assembler les éléments d’un tableau avec un séparateur.
