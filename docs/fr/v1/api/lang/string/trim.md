---
title: "DString.trim | référence API String"
description: "DString.trim supprime les espaces blancs aux deux extrémités d’une chaîne."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "replaceAll"
  link: "/fr/v1/api/lang/string/replaceAll"
next:
  text: "trimStart"
  link: "/fr/v1/api/lang/string/trimStart"
---

# trim

`DString.trim` supprime les espaces blancs aux deux extrémités d’une chaîne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/trim.ts-->
```

## Syntaxe

```ts
export function trim<
	GenericString extends string,
>(
	string: GenericString,
): TrimOutput<GenericString>;
```

`TrimOutput` désigne le type de retour calculé dont les garanties sont décrites ci-dessous.

## Paramètres

- `string` : chaîne à nettoyer.

## Valeur de retour

Retourne la chaîne sans les espaces blancs au début et à la fin. Les espaces internes restent inchangés. Le type conserve la longueur maximale connue ou déduite de l’entrée. Il ajoute la contrainte `Trimmed`. Les autres contraintes et le type littéral ne sont pas conservés.

Les espaces blancs comprennent notamment les espaces, tabulations et retours à la ligne reconnus par JavaScript.

## Voir aussi

- [DString.trimStart](/fr/v1/api/lang/string/trimStart) : supprimer les espaces au début.
- [DString.trimEnd](/fr/v1/api/lang/string/trimEnd) : supprimer les espaces à la fin.
- [DString.isTrimmed](/fr/v1/api/lang/string/isTrimmed) : vérifier une chaîne sans la transformer.
