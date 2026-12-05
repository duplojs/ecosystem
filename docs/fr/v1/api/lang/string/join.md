---
title: "DString.join | référence API String"
description: "DString.join assemble les chaînes d’un tableau en insérant un séparateur entre chaque paire d’éléments."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "prepend"
  link: "/fr/v1/api/lang/string/prepend"
next:
  text: "repeat"
  link: "/fr/v1/api/lang/string/repeat"
---

# join

`DString.join` assemble les chaînes d’un tableau en insérant un séparateur entre chaque paire d’éléments.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/join.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function join<
	GenericStrings extends readonly string[],
	GenericSeparator extends string,
>(
	separator: GenericSeparator,
): (
	strings: GenericStrings,
) => Join<GenericStrings, GenericSeparator>;
```

### Signature directe

```ts
export function join<
	GenericStrings extends readonly string[],
	GenericSeparator extends string,
>(
	strings: GenericStrings,
	separator: GenericSeparator,
): Join<GenericStrings, GenericSeparator>;
```

`Join` désigne le type de retour calculé. Ses garanties sont décrites ci-dessous.

## Paramètres

- `strings` : tableau de chaînes, éventuellement en lecture seule.
- `separator` : chaîne insérée entre deux éléments. Une chaîne vide les assemble directement.

## Valeur de retour

Retourne une chaîne contenant les éléments dans leur ordre d’origine. Un tableau vide donne `""` et un tableau d’un seul élément ne reçoit pas de séparateur. Pour un tuple de littéraux et un séparateur littéral, le type peut calculer le résultat littéral. Pour un tableau de longueur inconnue, il est `string`.

## Voir aussi

- [DString.split](/fr/v1/api/lang/string/split) : découper une chaîne selon un séparateur.
- [DString.concat](/fr/v1/api/lang/string/concat) : ajouter des chaînes sans séparateur.
