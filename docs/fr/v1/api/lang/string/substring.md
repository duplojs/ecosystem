---
title: "DString.substring | référence API String"
description: "DString.substring extrait une portion entre deux index ou jusqu’à la fin de la chaîne."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "slice"
  link: "/fr/v1/api/lang/string/slice"
next:
  text: "split"
  link: "/fr/v1/api/lang/string/split"
---

# substring

`DString.substring` extrait une portion entre deux index ou jusqu’à la fin de la chaîne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/substring.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function substring<
	GenericString extends string,
>(
	start: number,
	end?: number,
): (
	string: GenericString,
) => SubstringOutput<GenericString>;
```

### Signature directe

```ts
export function substring<
	GenericString extends string,
>(
	string: GenericString,
	start: number,
	end?: number,
): SubstringOutput<GenericString>;
```

`SubstringOutput` est un type de retour interne. Ses garanties sont décrites ci-dessous.

## Paramètres

- `string` : chaîne à découper.
- `start` : index de début inclus.
- `end` : index de fin exclu. Si elle est omise, l’extraction va jusqu’à la fin.

## Valeur de retour

Retourne la portion extraite, éventuellement vide. Le type conserve une borne maximale déduite de la chaîne d’origine, notamment à partir d’un littéral, d’une longueur exacte ou d’une contrainte `MaxCharacters`. Il conserve aussi les contraintes `AllowedCharacters` présentes. Il ne déduit pas la longueur exacte de la portion à partir des index et ne conserve pas les autres contraintes de la chaîne d’origine.

## Points d’attention

Les index négatifs et `NaN` sont traités comme `0`, les décimales sont tronquées vers zéro et les index sont limités à la longueur de la chaîne. Si `start` dépasse `end`, les deux bornes sont échangées. Contrairement à `slice`, un index négatif ne compte pas depuis la fin.

Les index comptent les unités de code UTF-16. Une portion peut couper une paire de substituts, par exemple au milieu d’un emoji.

## Voir aussi

- [DString.slice](/fr/v1/api/lang/string/slice) : extraire une portion selon d’autres règles de bornes.
- [DString.split](/fr/v1/api/lang/string/split) : découper selon un séparateur.
