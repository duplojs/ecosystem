---
title: "DString.normalize - Référence API String"
description: "DString.normalize normalise une chaîne selon une forme Unicode choisie."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "trimEnd"
  link: "/fr/v1/api/lang/string/trimEnd"
next:
  text: "toLowerCase"
  link: "/fr/v1/api/lang/string/toLowerCase"
---

# normalize

`DString.normalize` normalise une chaîne selon une forme Unicode choisie.

Un même caractère peut avoir plusieurs représentations Unicode. Par exemple, `é` peut être composé d’un seul point de code ou d’un `e` suivi d’un accent combinant. Ces chaînes peuvent sembler identiques tout en étant différentes lors d’une comparaison. Les normaliser dans la même forme facilite leur comparaison ou leur utilisation comme clés.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/normalize.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function normalize<
	GenericString extends string,
>(
	form: NormalizeForm,
): (
	string: GenericString,
) => string;
```

### Signature directe

```ts
export function normalize<
	GenericString extends string,
>(
	string: GenericString,
	form: NormalizeForm,
): string;
```

### Type auxiliaire

```ts
export type NormalizeForm = "NFC" | "NFD" | "NFKC" | "NFKD";
```

## Paramètres

- `string` : chaîne à normaliser.
- `form` : forme Unicode obligatoire. `NFC` compose les séquences équivalentes lorsque possible et `NFD` les décompose. `NFKC` et `NFKD` appliquent aussi les équivalences de compatibilité, puis composent ou décomposent respectivement.

## Valeur de retour

Retourne la chaîne normalisée. Son type est `string`, sans conservation du littéral ni des contraintes de l’entrée.

## Points d’attention

Les formes de compatibilité peuvent modifier des distinctions visuelles ou sémantiques. Par exemple, `NFKC` transforme `①` en `1`. Choisissez-les seulement si cette équivalence convient à votre usage. La normalisation ne supprime pas les accents et ne convertit pas la casse.

## Voir aussi

- [DString.toLowerCase](/fr/v1/api/lang/string/toLowerCase) : convertir séparément la casse.
- [DString.replaceAll](/fr/v1/api/lang/string/replaceAll) : remplacer explicitement un motif.
