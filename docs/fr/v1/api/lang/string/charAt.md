---
title: "DString.charAt - Référence API String"
description: "DString.charAt lit l’unité de code située à un index entier positif ou nul."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "at"
  link: "/fr/v1/api/lang/string/at"
next:
  text: "first"
  link: "/fr/v1/api/lang/string/first"
---

# charAt

`DString.charAt` lit l’unité de code située à un index entier positif ou nul.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/charAt.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function charAt<
	GenericString extends string,
	GenericIndex extends number,
>(
	index: GenericIndex & DNumber.RequirePositiveInteger<GenericIndex>,
): (
	string: GenericString,
) => CharAtOutput<GenericString>;
```

### Signature directe

```ts
export function charAt<
	GenericString extends string,
	GenericIndex extends number,
>(
	string: GenericString,
	index: GenericIndex & DNumber.RequirePositiveInteger<GenericIndex>,
): CharAtOutput<GenericString>;
```

### Type auxiliaire

```ts
type CharAtOutput<
	GenericString extends string,
> = GenericString extends AllowedCharacters<infer InferredCharactersRange extends CharactersRange>
	? string & MaxCharacters<1> & AllowedCharacters<InferredCharactersRange>
	: string & MaxCharacters<1>;
```

## Paramètres

- `string` : chaîne à lire.
- `index` : index entier positif ou nul. Cette contrainte est vérifiée par TypeScript.

## Valeur de retour

Retourne une chaîne contenant l’unité à l’index indiqué, ou une chaîne vide si l’index est hors limites. Le retour porte la contrainte `MaxCharacters<1>`. Si la chaîne possède une contrainte `AllowedCharacters`, celle-ci est conservée.

La contrainte sur l’index est statique. La fonction délègue à `String.prototype.charAt` et ne valide pas cet index à l’exécution.

## Points d’attention

Les positions correspondent aux unités de code UTF-16. Un caractère Unicode hors du plan multilingue de base, comme un emoji, occupe deux unités et peut donc être séparé.

## Voir aussi

- [DString.at](/fr/v1/api/lang/string/at) : lire à un index négatif ou obtenir `undefined` hors limites.
- [DString.first](/fr/v1/api/lang/string/first) : lire la première unité.
