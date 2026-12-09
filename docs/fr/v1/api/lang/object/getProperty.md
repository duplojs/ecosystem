---
title: "DObject.getProperty - Référence API Object"
description: "DObject.getProperty lit une propriété directe d’un objet."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Object"
  link: "/fr/v1/api/lang/object/"
next:
  text: "getDeepProperty"
  link: "/fr/v1/api/lang/object/getDeepProperty"
---

# getProperty

`DObject.getProperty` lit une propriété directe d’un objet à partir de sa clé et conserve le type de sa valeur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/getProperty/index.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function getProperty<
	GenericObject extends object,
	GenericFullObject extends MergeTopLevelUnionObject<GenericObject>,
	GenericKey extends keyof GenericFullObject,
>(
	key: GenericKey,
): (
	object: GenericObject,
) => GenericFullObject[GenericKey];
```

### Signature directe

```ts
export function getProperty<
	GenericObject extends object,
	GenericFullObject extends MergeTopLevelUnionObject<GenericObject>,
	GenericKey extends keyof GenericFullObject,
>(
	obj: GenericObject,
	key: GenericKey,
): GenericFullObject[GenericKey];
```

`MergeTopLevelUnionObject` réunit les clés des variantes d’une union. Une clé absente de certaines variantes est traitée comme facultative.

## Paramètres

- `obj` : objet dont la propriété est lue. Dans la forme curifiée, il est reçu comme `object`.
- `key` : clé directe de l’objet, y compris une clé numérique ou un symbole. Pour une union d’objets, elle peut appartenir à une seule variante.

## Valeur de retour

Retourne la valeur associée à la clé. Son type correspond à celui de la propriété et inclut `undefined` lorsque celle-ci peut être absente.

## Points d’attention

La clé désigne une seule propriété. Une chaîne contenant un point est traitée comme une clé littérale, pas comme un chemin. Pour accéder à une propriété imbriquée, utiliser `getDeepProperty`.

## Exemples complémentaires

### Lire une propriété dans un pipe

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/getProperty/composition.ts-->
```

## Voir aussi

- [DObject.getDeepProperty](/fr/v1/api/lang/object/getDeepProperty) : lire une propriété par un chemin.
- [DObject.hasKeys](/fr/v1/api/lang/object/hasKeys) : vérifier que des propriétés sont définies.
