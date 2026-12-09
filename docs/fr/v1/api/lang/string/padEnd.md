---
title: "DString.padEnd - Référence API String"
description: "DString.padEnd complète la fin d’une chaîne avec un motif jusqu’à atteindre une longueur cible."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "padStart"
  link: "/fr/v1/api/lang/string/padStart"
next:
  text: "replace"
  link: "/fr/v1/api/lang/string/replace"
---

# padEnd

`DString.padEnd` complète la fin d’une chaîne avec un motif jusqu’à atteindre une longueur cible.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/padEnd.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function padEnd<
	GenericString extends string,
	GenericTargetLength extends number,
>(
	targetLength: GenericTargetLength & DNumber.RequirePositiveInteger<GenericTargetLength>,
	padString: string,
): (
	string: GenericString,
) => PadEndOutput<GenericString>;
```

### Signature directe

```ts
export function padEnd<
	GenericString extends string,
	GenericTargetLength extends number,
>(
	string: GenericString,
	targetLength: GenericTargetLength & DNumber.RequirePositiveInteger<GenericTargetLength>,
	padString: string,
): PadEndOutput<GenericString>;
```

`PadEndOutput` désigne le type de retour calculé. Ses garanties sont décrites ci-dessous.

## Paramètres

- `string` : chaîne à compléter.
- `targetLength` : longueur totale visée, en unités de code UTF-16. Le type exige un entier positif ou nul.
- `padString` : motif obligatoire ajouté à la fin. Il est répété et tronqué si nécessaire.

## Valeur de retour

Retourne la chaîne complétée à la fin. Si elle atteint déjà la longueur cible, ou si le motif est vide, elle reste inchangée. Le type conserve la longueur minimale déduite de l’entrée, mais ne calcule pas une nouvelle longueur minimale à partir de la cible. Les autres contraintes de l’entrée ne sont pas conservées.

## Voir aussi

- [DString.padStart](/fr/v1/api/lang/string/padStart) : compléter au début.
- [DString.repeat](/fr/v1/api/lang/string/repeat) : répéter un motif un nombre donné de fois.
