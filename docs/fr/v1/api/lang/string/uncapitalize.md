---
title: "DString.uncapitalize - Référence API String"
description: "DString.uncapitalize met en minuscule le premier caractère."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "capitalize"
  link: "/fr/v1/api/lang/string/capitalize"
next:
  text: "to"
  link: "/fr/v1/api/lang/string/to"
---

# uncapitalize

`DString.uncapitalize` met en minuscule le premier caractère de la chaîne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/uncapitalize.ts-->
```

## Syntaxe

```ts
export function uncapitalize<
	GenericString extends string,
>(
	string: GenericString,
): UncapitalizeOutput<GenericString>;
```

`UncapitalizeOutput` désigne le type de retour calculé dont les garanties sont décrites ci-dessous.

## Paramètres

- `string` : chaîne à transformer.

## Valeur de retour

Retourne la chaîne transformée. La fonction transforme uniquement le premier élément UTF-16 de la chaîne avec les règles de casse JavaScript. Le reste de la chaîne conserve sa casse. Une chaîne vide reste vide.

Pour une chaîne littérale connue, le type du résultat utilise `Uncapitalize` de TypeScript. Le type conserve la longueur minimale connue ou déduite de l’entrée. Les autres contraintes de longueur et les contraintes de format ne sont pas conservées.

## Points d’attention

Le premier élément UTF-16 ne correspond pas toujours à un caractère Unicode complet. La fonction ne cherche pas la première lettre après un espace ou un signe de ponctuation.

## Voir aussi

- [DString.capitalize](/fr/v1/api/lang/string/capitalize) : mettre le premier caractère en majuscule.
- [DString.toUpperCase](/fr/v1/api/lang/string/toUpperCase) : convertir toute la chaîne en majuscules.
