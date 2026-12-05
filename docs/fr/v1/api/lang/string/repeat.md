---
title: "DString.repeat | référence API String"
description: "DString.repeat répète une chaîne le nombre de fois demandé, sans séparateur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "join"
  link: "/fr/v1/api/lang/string/join"
next:
  text: "padStart"
  link: "/fr/v1/api/lang/string/padStart"
---

# repeat

`DString.repeat` répète une chaîne le nombre de fois demandé, sans séparateur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/repeat.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function repeat<
	GenericString extends string,
	GenericCount extends number,
>(
	count: GenericCount & DNumber.RequirePositiveInteger<GenericCount>,
): (
	string: GenericString,
) => RepeatOutput<GenericString>;
```

### Signature directe

```ts
export function repeat<
	GenericString extends string,
	GenericCount extends number,
>(
	string: GenericString,
	count: GenericCount & DNumber.RequirePositiveInteger<GenericCount>,
): RepeatOutput<GenericString>;
```

`RepeatOutput` désigne le type de retour calculé. Ses garanties sont décrites ci-dessous.

## Paramètres

- `string` : chaîne à répéter.
- `count` : nombre de répétitions, entier positif ou nul établi par le type.

## Valeur de retour

Retourne la chaîne répétée. Avec `0`, le résultat est vide. Le type est `string`, avec la contrainte de caractères autorisés de l’entrée lorsqu’elle existe. La longueur et le littéral du résultat ne sont pas calculés.

## Points d’attention

Le type vérifie la contrainte sur `count`. Au runtime, un nombre négatif ou non fini retourne une chaîne vide. Pour les autres valeurs, la fonction utilise `String.prototype.repeat`, qui tronque les nombres fractionnaires.

## Voir aussi

- [DString.join](/fr/v1/api/lang/string/join) : assembler plusieurs chaînes avec un séparateur.
- [DString.padStart](/fr/v1/api/lang/string/padStart) : compléter une chaîne jusqu’à une longueur cible.
