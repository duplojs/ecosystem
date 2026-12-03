---
title: "DArray.fillAll | remplace tous les éléments par une même valeur"
description: "DArray.fillAll remplace tous les éléments par une même valeur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "fill"
  link: "/fr/v1/api/lang/array/fill"
next:
  text: "copyWithin"
  link: "/fr/v1/api/lang/array/copyWithin"
---

# fillAll

`DArray.fillAll` remplace tous les éléments par une même valeur sans modifier le tableau source.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/fillAll.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function fillAll<
	GenericElement extends unknown,
>(
	element: GenericElement,
): <GenericArray extends readonly unknown[]>(
	array: GenericArray,
) => FillAllOutput<GenericArray, GenericElement>;
```

### Signature directe

```ts
export function fillAll<
	GenericElement extends unknown,
	GenericArray extends readonly unknown[],
>(
	array: GenericArray,
	element: GenericElement,
): FillAllOutput<GenericArray, GenericElement>;
```

Les types de retour nommés décrivent les garanties indiquées ci-dessous.

## Paramètres

- `array` : tableau source, qui reste inchangé.
- `element` : valeur utilisée pour remplir le tableau.

## Valeur de retour

Retourne un nouveau tableau en lecture seule dont les éléments ont le type de `element`. Les contraintes de longueur compatibles sont conservées, mais pas la structure de tuple.

## Points d’attention

Une même référence est placée à chaque position lorsque `element` est un objet. Un tableau vide reste vide.

## Voir aussi

- [DArray.copyWithin](/fr/v1/api/lang/array/copyWithin) : copie une plage vers une autre position du tableau.
