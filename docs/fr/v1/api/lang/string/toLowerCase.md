---
title: "DString.toLowerCase | référence API String"
description: "DString.toLowerCase convertit toute la chaîne en minuscules."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "normalize"
  link: "/fr/v1/api/lang/string/normalize"
next:
  text: "toUpperCase"
  link: "/fr/v1/api/lang/string/toUpperCase"
---

# toLowerCase

`DString.toLowerCase` convertit toute la chaîne en minuscules.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/toLowerCase.ts-->
```

## Syntaxe

```ts
export function toLowerCase<
	GenericString extends string,
>(
	string: GenericString,
): ToLowerCaseOutput<GenericString>;
```

`ToLowerCaseOutput` désigne le type de retour calculé dont les garanties sont décrites ci-dessous.

## Paramètres

- `string` : chaîne à transformer.

## Valeur de retour

Retourne la chaîne transformée. La fonction applique les règles de casse JavaScript à toute la chaîne. Les caractères sans correspondance dans la casse demandée restent inchangés.

Pour une chaîne littérale connue, le type du résultat utilise `Lowercase` de TypeScript. Le type conserve la longueur minimale connue ou déduite de l’entrée. Les autres contraintes de longueur et les contraintes de format ne sont pas conservées.

## Voir aussi

- [DString.toUpperCase](/fr/v1/api/lang/string/toUpperCase) : convertir toute la chaîne en majuscules.
- [DString.capitalize](/fr/v1/api/lang/string/capitalize) : mettre uniquement le premier caractère en majuscule.
