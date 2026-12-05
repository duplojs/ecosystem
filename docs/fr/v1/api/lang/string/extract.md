---
title: "DString.extract | référence API String"
description: "DString.extract extrait une correspondance et ses groupes."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "test"
  link: "/fr/v1/api/lang/string/test"
next:
  text: "extractAll"
  link: "/fr/v1/api/lang/string/extractAll"
---

# extract

`DString.extract` extrait une correspondance et ses groupes.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/extract.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function extract<
	GenericString extends string,
>(
	pattern: string | RegExp,
): (
	string: GenericString,
) => ExtractOutput<GenericString> | undefined;
```

### Signature directe

```ts
export function extract<
	GenericString extends string,
>(
	string: GenericString,
	pattern: string | RegExp,
): ExtractOutput<GenericString> | undefined;
```

### Type auxiliaire

```ts
export interface ExtractOutput<
	GenericString extends string = string,
> {
	matchedValue: string;
	groups: string[];
	namedGroups: Record<string, string | undefined>;
	offset: number;
	self: GenericString;
}
```

## Paramètres

- `string` : chaîne à examiner.
- `pattern` : expression régulière ou chaîne interprétée comme une expression régulière.

## Valeur de retour

Retourne un objet `ExtractOutput` ou `undefined` si le motif ne correspond pas. `matchedValue` contient le texte trouvé, `groups` les captures numérotées, `namedGroups` les captures nommées, `offset` leur position initiale en unités UTF-16 et `self` la chaîne source. Le type de `self` conserve celui de la chaîne passée.

## Points d’attention

Une chaîne passée comme motif est convertie en expression régulière. Sans le drapeau `g`, les captures optionnelles absentes peuvent valoir `undefined` dans `groups`, malgré son type déclaré `string[]`. Sans groupes nommés, `namedGroups` vaut `{}`.

Avec le drapeau `g`, la méthode JavaScript `match` retourne toutes les correspondances sans captures ni position. `matchedValue` contient alors la première, `groups` les suivantes et `offset` vaut `0`, même si la première correspondance commence plus loin. Pour obtenir chaque occurrence avec ses captures et sa position, utilisez `extractAll`.

## Voir aussi

- [DString.extractAll](/fr/v1/api/lang/string/extractAll) : parcourir toutes les correspondances avec leurs captures.
