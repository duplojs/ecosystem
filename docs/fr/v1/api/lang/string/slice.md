---
title: "DString.slice - Référence API String"
description: "DString.slice extrait une portion comprise entre deux index, avec la possibilité de compter depuis la fin."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isUuid"
  link: "/fr/v1/api/lang/string/isUuid"
next:
  text: "substring"
  link: "/fr/v1/api/lang/string/substring"
---

# slice

`DString.slice` extrait une portion comprise entre deux index, avec la possibilité de compter depuis la fin.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/slice.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function slice<
	GenericString extends string,
>(
	start: number,
	end: number,
): (
	string: GenericString,
) => SliceOutput<GenericString>;
```

### Signature directe

```ts
export function slice<
	GenericString extends string,
>(
	string: GenericString,
	start: number,
	end: number,
): SliceOutput<GenericString>;
```

`SliceOutput` est un type de retour interne. Ses garanties sont décrites ci-dessous.

## Paramètres

- `string` : chaîne à découper.
- `start` : index de début inclus.
- `end` : index de fin exclu. Cette borne est obligatoire.

## Valeur de retour

Retourne la portion extraite, éventuellement vide. Le type conserve une borne maximale déduite de la chaîne d’origine, notamment à partir d’un littéral, d’une longueur exacte ou d’une contrainte `MaxCharacters`. Il conserve aussi les contraintes `AllowedCharacters` présentes. Il ne déduit pas la longueur exacte de la portion à partir des index et ne conserve pas les autres contraintes de la chaîne d’origine.

## Points d’attention

Les index négatifs comptent depuis la fin de la chaîne. Les index sont ramenés dans les limites de la chaîne et les décimales sont tronquées vers zéro. Si la fin précède le début, le résultat est vide. Contrairement à `substring`, les bornes ne sont pas échangées.

Les index comptent les unités de code UTF-16. Une portion peut couper une paire de substituts, par exemple au milieu d’un emoji.

## Voir aussi

- [DString.substring](/fr/v1/api/lang/string/substring) : extraire une portion selon d’autres règles de bornes.
- [DString.split](/fr/v1/api/lang/string/split) : découper selon un séparateur.
