---
title: "DString.extractAll | référence API String"
description: "DString.extractAll produit les correspondances d’une expression régulière globale."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "extract"
  link: "/fr/v1/api/lang/string/extract"
next:
  text: "isNotEmpty"
  link: "/fr/v1/api/lang/string/isNotEmpty"
---

# extractAll

`DString.extractAll` produit les correspondances d’une expression régulière globale.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/extractAll.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function extractAll<
	GenericString extends string,
>(
	pattern: RegExp,
): (
	string: GenericString,
) => Generator<ExtractOutput<GenericString>>;
```

### Signature directe

```ts
export function extractAll<
	GenericString extends string,
>(
	string: GenericString,
	pattern: RegExp,
): Generator<ExtractOutput<GenericString>>;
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
- `pattern` : expression régulière avec le drapeau `g`.

## Valeur de retour

Retourne une génératrice d’objets `ExtractOutput`, vide en l’absence de correspondance. Chaque objet contient le texte trouvé, ses captures, sa position en unités UTF-16 et la chaîne source. Le type de `self` conserve celui de cette chaîne.

## Points d’attention

Le motif doit porter le drapeau `g`, sinon `matchAll` lève une `TypeError`. La recherche commence à partir de son `lastIndex` et ne modifie pas celui du motif d’origine.

La déclaration annonce `namedGroups` comme un objet, mais la valeur retournée est `undefined` en l’absence de groupes nommés. Les captures optionnelles absentes peuvent aussi valoir `undefined` dans `groups`, malgré son type déclaré `string[]`.

## Voir aussi

- [DString.extract](/fr/v1/api/lang/string/extract) : extraire une correspondance et ses captures.
