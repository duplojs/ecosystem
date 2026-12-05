---
title: "DString.trimEnd | référence API String"
description: "DString.trimEnd supprime les espaces blancs à la fin d’une chaîne."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "trimStart"
  link: "/fr/v1/api/lang/string/trimStart"
next:
  text: "normalize"
  link: "/fr/v1/api/lang/string/normalize"
---

# trimEnd

`DString.trimEnd` supprime les espaces blancs à la fin d’une chaîne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/trimEnd.ts-->
```

## Syntaxe

```ts
export function trimEnd<
	GenericString extends string,
>(
	string: GenericString,
): TrimEndOutput<GenericString>;
```

`TrimEndOutput` désigne le type de retour calculé dont les garanties sont décrites ci-dessous.

## Paramètres

- `string` : chaîne à nettoyer.

## Valeur de retour

Retourne la chaîne sans les espaces blancs à la fin. Les espaces internes restent inchangés. Le type conserve la longueur maximale connue ou déduite de l’entrée. Il n’ajoute pas la contrainte `Trimmed`, car l’autre extrémité peut encore contenir des espaces blancs. Les autres contraintes et le type littéral ne sont pas conservés.

Les espaces blancs comprennent notamment les espaces, tabulations et retours à la ligne reconnus par JavaScript.

## Voir aussi

- [DString.trim](/fr/v1/api/lang/string/trim) : supprimer les espaces aux deux extrémités.
- [DString.trimStart](/fr/v1/api/lang/string/trimStart) : supprimer les espaces au début.
