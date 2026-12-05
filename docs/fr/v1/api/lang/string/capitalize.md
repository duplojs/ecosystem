---
title: "DString.capitalize | référence API String"
description: "DString.capitalize met en majuscule le premier caractère."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "toUpperCase"
  link: "/fr/v1/api/lang/string/toUpperCase"
next:
  text: "uncapitalize"
  link: "/fr/v1/api/lang/string/uncapitalize"
---

# capitalize

`DString.capitalize` met en majuscule le premier caractère de la chaîne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/capitalize.ts-->
```

## Syntaxe

```ts
export function capitalize<
	GenericString extends string,
>(
	string: GenericString,
): CapitalizeOutput<GenericString>;
```

`CapitalizeOutput` désigne le type de retour calculé dont les garanties sont décrites ci-dessous.

## Paramètres

- `string` : chaîne à transformer.

## Valeur de retour

Retourne la chaîne transformée. La fonction transforme uniquement le premier élément UTF-16 de la chaîne avec les règles de casse JavaScript. Le reste de la chaîne conserve sa casse. Une chaîne vide reste vide.

Pour une chaîne littérale connue, le type du résultat utilise `Capitalize` de TypeScript. Le type conserve la longueur minimale et la longueur exacte connue ou déduite de l’entrée. Les autres contraintes de longueur et les contraintes de format ne sont pas conservées.

## Points d’attention

Le premier élément UTF-16 ne correspond pas toujours à un caractère Unicode complet. La fonction ne cherche pas la première lettre après un espace ou un signe de ponctuation.

La longueur exacte conservée par le type ne correspond pas toujours à la longueur réelle après conversion Unicode. Par exemple, `ß` devient `SS`. Ne vous appuyez pas sur cette contrainte pour une chaîne dont le premier caractère peut produire plusieurs caractères en majuscules.

## Voir aussi

- [DString.uncapitalize](/fr/v1/api/lang/string/uncapitalize) : mettre le premier caractère en minuscule.
- [DString.toUpperCase](/fr/v1/api/lang/string/toUpperCase) : convertir toute la chaîne en majuscules.
