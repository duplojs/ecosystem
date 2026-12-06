---
title: "DObject.discriminate | référence API Object"
description: "DObject.discriminate teste et affine une propriété d’un objet."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "hasKeys"
  link: "/fr/v1/api/lang/object/hasKeys"
next:
  text: "isSimple"
  link: "/fr/v1/api/lang/object/isSimple"
---

# discriminate

`DObject.discriminate` applique un prédicat à une propriété. Si ce prédicat est un prédicat de type, le résultat permet aussi d’affiner l’objet et de distinguer les variantes compatibles d’une union.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/discriminate.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function discriminate<
	GenericInput extends object,
	GenericKey extends keyof GenericInput,
	GenericPredicatedValue extends GenericInput[GenericKey],
>(
	key: GenericKey,
	predicate: (value: GenericInput[GenericKey]) => value is GenericPredicatedValue,
): (
	input: GenericInput,
) => input is GenericInput & { [Prop in GenericKey]: GenericPredicatedValue };
```

### Signature curifiée avec prédicat booléen

```ts
export function discriminate<
	GenericInput extends object,
	GenericKey extends keyof GenericInput,
>(
	key: GenericKey,
	predicate: (value: GenericInput[GenericKey]) => boolean,
): (input: GenericInput) => boolean;
```

### Signature directe avec prédicat de type

```ts
export function discriminate<
	GenericInput extends object,
	GenericKey extends keyof GenericInput,
	GenericPredicatedValue extends GenericInput[GenericKey],
>(
	input: GenericInput,
	key: GenericKey,
	predicate: (value: GenericInput[GenericKey]) => value is GenericPredicatedValue,
): input is GenericInput & { [Prop in GenericKey]: GenericPredicatedValue };
```

### Signature directe avec prédicat booléen

```ts
export function discriminate<
	GenericInput extends object,
	GenericKey extends keyof GenericInput,
>(
	input: GenericInput,
	key: GenericKey,
	predicate: (value: GenericInput[GenericKey]) => boolean,
): boolean;
```

## Paramètres

- `input` : objet à vérifier.
- `key` : clé de la propriété à tester.
- `predicate` : fonction qui reçoit la valeur de cette propriété et retourne un booléen. Un prédicat de type permet aussi un affinement statique.

## Valeur de retour

Retourne le résultat du prédicat. Avec un prédicat de type, la branche positive conserve le type initial de l’objet en intersection avec la propriété affinée. Avec une union discriminée, cette intersection permet d’accéder aux propriétés des variantes compatibles. Un prédicat retournant seulement `boolean` ne fournit pas cette garantie.

## Voir aussi

- [DObject.hasKeys](/fr/v1/api/lang/object/hasKeys) : vérifier que des propriétés sont définies.
- [DObject.discriminateEntryValue](/fr/v1/api/lang/object/discriminateEntryValue) : tester la valeur d’une entrée.
