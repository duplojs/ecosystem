---
title: "DString.split - Référence API String"
description: "DString.split découpe une chaîne à partir d’un séparateur et retourne les portions obtenues."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "substring"
  link: "/fr/v1/api/lang/string/substring"
next:
  text: "shift"
  link: "/fr/v1/api/lang/string/shift"
---

# split

`DString.split` découpe une chaîne à partir d’un séparateur et retourne les portions obtenues.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/split.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function split<
	GenericString extends string,
	GenericSeparator extends string | RegExp,
>(
	separator: GenericSeparator,
): (
	string: GenericString,
) => SplitOutput<GenericString, GenericSeparator>;
```

### Signature directe

```ts
export function split<
	GenericString extends string,
	GenericSeparator extends string | RegExp,
	GenericLimit extends number = never,
>(
	string: GenericString,
	separator: GenericSeparator,
	params?: SplitParams<GenericLimit>,
): SplitOutput<GenericString, GenericSeparator, GenericLimit>;
```

### Type auxiliaire

```ts
export interface SplitParams<
	GenericLimit extends number,
> {
	limit: GenericLimit;
}
```

`SplitOutput` est un type de retour interne. Ses garanties sont décrites ci-dessous.

## Paramètres

- `string` : chaîne à découper.
- `separator` : chaîne littérale ou expression régulière qui sépare les portions. Une chaîne vide découpe en unités de code UTF-16.
- `params` : options de la forme directe. `limit` est le nombre maximal d’éléments produits avant filtrage des captures absentes. Une limite entière positive ou nulle est transmise au découpage JavaScript. Une limite négative ou non entière est ignorée. JavaScript convertit les limites transmises en entier non signé sur 32 bits. Ainsi, `4294967296` devient `0`. La forme curifiée ne prend pas cette option.

## Valeur de retour

Retourne un tableau en lecture seule contenant au moins une chaîne. Sans correspondance du séparateur, il contient la chaîne d’origine. Si le découpage produit un tableau vide, notamment avec une limite de `0`, la fonction retourne `[""]`.

Pour une chaîne et un séparateur littéraux, le type peut calculer le nombre exact de portions et tenir compte d’une limite littérale. Les éléments restent typés `string`, pas comme leurs valeurs littérales. Avec une expression régulière, un séparateur vide, une chaîne générale ou une limite dont la valeur ne peut pas être exploitée, le type garantit au moins un élément. Les contraintes de la chaîne d’origine ne sont pas conservées sur les éléments.

## Points d’attention

Avec une expression régulière, les groupes capturants sont inclus dans le résultat. Les captures non participantes, qui valent `undefined`, sont retirées après application de la limite. Les captures vides sont conservées. La limite peut donc produire moins d’éléments que prévu après ce filtrage.

## Voir aussi

- [DString.slice](/fr/v1/api/lang/string/slice) : extraire une portion par ses index.
- [DString.join](/fr/v1/api/lang/string/join) : assembler des chaînes avec un séparateur.
