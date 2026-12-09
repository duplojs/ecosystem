---
title: "DCommon.createInterpolation | référence API Common"
description: "DCommon.createInterpolation prépare un modèle textuel réutilisable."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "detachObjectMethod"
  link: "/fr/v1/api/lang/common/detachObjectMethod"
next:
  text: "escapeRegExp"
  link: "/fr/v1/api/lang/common/escapeRegExp"
---

# createInterpolation

`DCommon.createInterpolation` prépare une fonction qui remplace les identifiants entre accolades par les valeurs fournies à chaque appel. Un même modèle peut ainsi produire plusieurs textes.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/createInterpolation/index.ts-->
```

## Syntaxe

```ts
export function createInterpolation<
	GenericTemplate extends string,
	GenericInterpolationId extends ExtractInterpolationId<GenericTemplate>,
	GenericStrict extends boolean,
>(
	template: GenericTemplate,
	strict?: GenericStrict,
): <
	GenericInterpolationMapperValue extends string,
	GenericInterpolationValues extends Record<GenericInterpolationId, GenericInterpolationMapperValue>,
>(
	...[interpolationValues]: IsEqual<GenericInterpolationId, never> extends true
		? []
		: [interpolationValues: GenericInterpolationValues]
) => IsEqual<GenericStrict, true> extends true
	? ReplaceInterpolationIdByValues<GenericTemplate, GenericInterpolationValues>
	: string;
```

Les types auxiliaires extraient les identifiants du modèle et calculent le texte après substitution.

## Paramètres

- `template` : modèle contenant zéro ou plusieurs identifiants sous la forme `{id}`. Toutes les occurrences d’un même identifiant sont remplacées.
- `strict` : option facultative. Avec `true`, le type du résultat reflète les substitutions. Sans cette option, il est `string`. Elle ne change pas le comportement à l’exécution.

## Valeur de retour

Retourne une fonction réutilisable. Appelez-la avec un objet dont les clés correspondent aux identifiants du modèle et dont les valeurs sont des chaînes. Si le modèle littéral ne contient aucun identifiant, appelez-la sans argument. TypeScript vérifie les clés requises et les types des valeurs lorsque le modèle est connu à la compilation.

En mode strict, les valeurs littérales sont répercutées dans le type du résultat. Une valeur de type `string` produit une partie variable dans ce type. La fonction effectue la substitution à l’exécution sans valider l’objet fourni.

## Exemples complémentaires

### Modèle sans identifiant et mode non strict

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/createInterpolation/usage.ts-->
```

## Voir aussi

- [DString.replaceAll](/fr/v1/api/lang/string/replaceAll) : remplacer toutes les occurrences d’un motif dans une chaîne.
