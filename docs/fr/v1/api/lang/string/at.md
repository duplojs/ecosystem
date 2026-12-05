---
title: "DString.at | référence API String"
description: "DString.at lit l’unité de code située à un index dans une chaîne."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "String"
  link: "/fr/v1/api/lang/string/"
next:
  text: "charAt"
  link: "/fr/v1/api/lang/string/charAt"
---

# at

`DString.at` lit l’unité de code située à un index dans une chaîne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/at.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function at<
	GenericString extends string,
	GenericIndex extends number,
>(
	index: GenericIndex,
): (
	string: GenericString,
) => GenericString extends string
	? At<GenericString, GenericIndex>
	: never;
```

### Signature directe

```ts
export function at<
	GenericString extends string,
	GenericIndex extends number,
>(
	string: GenericString,
	index: GenericIndex,
): GenericString extends string
	? At<GenericString, GenericIndex>
	: never;
```

## Paramètres

- `string` : chaîne à lire.
- `index` : position à lire. Un index négatif compte depuis la fin, avec `-1` pour la dernière unité.

## Valeur de retour

Retourne l’unité à l’index indiqué, ou `undefined` si l’index est hors limites. Les index décimaux sont tronqués vers zéro à l’exécution.

Pour une chaîne littérale et un index connu, `At` peut déduire le littéral à cette position ou `undefined`. Pour une chaîne générale, il tient compte des contraintes de longueur et des caractères autorisés, et inclut `undefined` si la présence ne peut pas être garantie.

## Points d’attention

Les positions correspondent aux unités de code UTF-16. Un caractère Unicode hors du plan multilingue de base, comme un emoji, occupe deux unités et peut donc être séparé.

## Voir aussi

- [DString.charAt](/fr/v1/api/lang/string/charAt) : obtenir une chaîne vide hors limites avec un index entier positif ou nul.
- [DString.first](/fr/v1/api/lang/string/first) : lire la première unité.
- [DString.last](/fr/v1/api/lang/string/last) : lire la dernière unité.
