---
title: "DString.trimStart - Référence API String"
description: "DString.trimStart supprime les espaces blancs au début d’une chaîne."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "trim"
  link: "/fr/v1/api/lang/string/trim"
next:
  text: "trimEnd"
  link: "/fr/v1/api/lang/string/trimEnd"
---

# trimStart

`DString.trimStart` supprime les espaces blancs au début d’une chaîne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/trimStart.ts-->
```

## Syntaxe

```ts
export function trimStart<
	GenericString extends string,
>(
	string: GenericString,
): TrimStartOutput<GenericString>;
```

`TrimStartOutput` désigne le type de retour calculé dont les garanties sont décrites ci-dessous.

## Paramètres

- `string` : chaîne à nettoyer.

## Valeur de retour

Retourne la chaîne sans les espaces blancs au début. Les espaces internes restent inchangés. Le type conserve la longueur maximale connue ou déduite de l’entrée. Il n’ajoute pas la contrainte `Trimmed`, car l’autre extrémité peut encore contenir des espaces blancs. Les autres contraintes et le type littéral ne sont pas conservés.

Les espaces blancs comprennent notamment les espaces, tabulations et retours à la ligne reconnus par JavaScript.

## Voir aussi

- [DString.trim](/fr/v1/api/lang/string/trim) : supprimer les espaces aux deux extrémités.
- [DString.trimEnd](/fr/v1/api/lang/string/trimEnd) : supprimer les espaces à la fin.
