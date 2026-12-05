---
title: "DString.toUpperCase | référence API String"
description: "DString.toUpperCase convertit toute la chaîne en majuscules."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "toLowerCase"
  link: "/fr/v1/api/lang/string/toLowerCase"
next:
  text: "capitalize"
  link: "/fr/v1/api/lang/string/capitalize"
---

# toUpperCase

`DString.toUpperCase` convertit toute la chaîne en majuscules.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/toUpperCase.ts-->
```

## Syntaxe

```ts
export function toUpperCase<
	GenericString extends string,
>(
	string: GenericString,
): ToUpperCaseOutput<GenericString>;
```

`ToUpperCaseOutput` désigne le type de retour calculé dont les garanties sont décrites ci-dessous.

## Paramètres

- `string` : chaîne à transformer.

## Valeur de retour

Retourne la chaîne transformée. La fonction applique les règles de casse JavaScript à toute la chaîne. Les caractères sans correspondance dans la casse demandée restent inchangés.

Pour une chaîne littérale connue, le type du résultat utilise `Uppercase` de TypeScript. Le type conserve la longueur minimale connue ou déduite de l’entrée. Les autres contraintes de longueur et les contraintes de format ne sont pas conservées.

## Voir aussi

- [DString.toLowerCase](/fr/v1/api/lang/string/toLowerCase) : convertir toute la chaîne en minuscules.
- [DString.capitalize](/fr/v1/api/lang/string/capitalize) : mettre uniquement le premier caractère en majuscule.
