---
title: "DString.isComposedOf - Référence API String"
description: "DString.isComposedOf vérifie que tous les caractères d’une chaîne appartiennent aux plages indiquées."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "maxCharacters"
  link: "/fr/v1/api/lang/string/maxCharacters"
next:
  text: "isTrimmed"
  link: "/fr/v1/api/lang/string/isTrimmed"
---

# isComposedOf

`DString.isComposedOf` vérifie que tous les caractères d’une chaîne appartiennent aux plages indiquées.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/isComposedOf.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function isComposedOf<
	GenericValue extends string,
	GenericCharactersRange extends CharactersRange,
>(
	charactersRange: DCommon.MaybeArray<GenericCharactersRange>,
): (
	value: GenericValue,
) => value is ComputedCompositionPredicate<
	GenericValue,
	GenericCharactersRange
>;
```

### Signature directe

```ts
export function isComposedOf<
	GenericValue extends string,
	GenericCharactersRange extends CharactersRange,
>(
	value: GenericValue,
	charactersRange: DCommon.MaybeArray<GenericCharactersRange>,
): value is ComputedCompositionPredicate<
	GenericValue,
	GenericCharactersRange
>;
```

`ComputedCompositionPredicate` représente le calcul interne de compatibilité des caractères autorisés.

## Paramètres

- `value` : chaîne à vérifier.
- `charactersRange` : plage ou tableau de plages parmi `"a-z"`, `"A-Z"` et `"0-9"`.

## Valeur de retour

Retourne `true` si chaque caractère appartient à au moins une plage. La branche vraie reçoit une contrainte `AllowedCharacters` lorsque nécessaire. Les contraintes déjà connues peuvent permettre de conserver ou d’écarter des membres d’une union. Une chaîne vide satisfait cette vérification.

## Voir aussi

- [DString.isNotEmpty](/fr/v1/api/lang/string/isNotEmpty) : exiger au moins un caractère.
