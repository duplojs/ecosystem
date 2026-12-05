---
title: "DString.replaceAll | référence API String"
description: "DString.replaceAll remplace toutes les correspondances d’un motif par du texte."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "replace"
  link: "/fr/v1/api/lang/string/replace"
next:
  text: "trim"
  link: "/fr/v1/api/lang/string/trim"
---

# replaceAll

`DString.replaceAll` remplace toutes les correspondances d’un motif par du texte.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/replaceAll.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function replaceAll<
	GenericString extends string,
>(
	pattern: string | RegExp,
	replacement: string | StringReplacer<GenericString>,
): (
	string: GenericString,
) => string;
```

### Signature directe

```ts
export function replaceAll<
	GenericString extends string,
>(
	string: GenericString,
	pattern: string | RegExp,
	replacement: string | StringReplacer<GenericString>,
): string;
```

### Types auxiliaires

```ts
export interface StringReplacerParams<
	GenericString extends string = string,
> {
	matchedValue: string;
	groups: (string | undefined)[];
	namedGroups: Record<string, string | undefined>;
	offset: number;
	self: GenericString;
}

export type StringReplacer<
	GenericString extends string = string,
> = (
	params: StringReplacerParams<GenericString>,
) => string;
```

## Paramètres

- `string` : chaîne à transformer.
- `pattern` : texte littéral ou expression régulière à rechercher.
- `replacement` : texte de remplacement ou fonction appelée pour chaque correspondance. Elle reçoit un objet contenant `matchedValue`, la correspondance, `groups`, les groupes capturants dans leur ordre, `namedGroups`, les groupes nommés, `offset`, la position en unités UTF-16, et `self`, la chaîne d’origine. Un groupe non participé vaut `undefined`. Sans groupes nommés, `namedGroups` est vide. La chaîne retournée par la fonction remplace la correspondance.

## Valeur de retour

Retourne la chaîne après remplacement, ou la chaîne initiale si aucun motif ne correspond. Le type retourné est `string`, sans conservation du littéral ni des contraintes de l’entrée.

## Points d’attention

Un motif textuel est recherché littéralement à chaque occurrence. Une expression régulière est utilisée avec le drapeau `g` : s’il est absent, la fonction crée une expression globale en conservant ses autres drapeaux.

Une chaîne de remplacement accepte les substitutions JavaScript, notamment `$$` pour un dollar, `$&` pour la correspondance, `$1` pour un groupe capturant et `$<nom>` pour un groupe nommé. Le résultat d’une fonction de remplacement est utilisé comme texte littéral, sans interpréter ces substitutions.

## Voir aussi

- [DString.replace](/fr/v1/api/lang/string/replace) : contrôler le remplacement avec un motif éventuellement global.
- [DString.extract](/fr/v1/api/lang/string/extract) : lire une correspondance et ses groupes.
