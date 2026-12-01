---
title: "DEither.keepAsRightByInformation | reclasser selon les informations"
description: "DEither.keepAsRightByInformation permet de reclasser selon les informations."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "asyncGroup"
  link: "/fr/v1/api/lang/either/asyncGroup"
next:
  text: "keepAsRightSelection"
  link: "/fr/v1/api/lang/either/keepAsRightSelection"
---

# keepAsRightByInformation

`DEither.keepAsRightByInformation` reclasse les issues selon les informations retenues. Cette adaptation permet de décider quelles issues autorisent la suite d’un [rightPipe](/fr/v1/api/lang/either/rightPipe).

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/keepAsRightByInformation.ts-->
```

## Syntaxe

Les signatures suivantes sont synthétiques. Le type de retour nommé représente le calcul décrit dans la section Valeur de retour.

### Signature curifiée

```ts
export function keepAsRightByInformation<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericInformation extends (
		GenericInput extends Either ? GetInformation<GenericInput> : never
	),
>(
	information: GenericInformation | GenericInformation[],
): (
	input: GenericInput,
) => Reclassified<GenericInput, GenericInformation>;
```

### Signature directe

```ts
export function keepAsRightByInformation<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericInformation extends (
		GenericInput extends Either ? GetInformation<GenericInput> : never
	),
>(
	input: GenericInput,
	information: GenericInformation | GenericInformation[],
): Reclassified<GenericInput, GenericInformation>;
```

Ici, `Either` désigne une union de `Right` et de `Left`.

## Paramètres

- `input` : résultat à reclasser ou autre valeur à transmettre.
- `information` : information ou tableau d’informations à considérer comme `Right`. Les informations doivent appartenir aux variantes `Either` possibles de l’entrée.

## Valeur de retour

Retourne le résultat reclassé en conservant son information et sa valeur :

- Une information retenue produit un `Right`, même si l’entrée était un `Left`.
- Toute autre information produit un `Left`, même si l’entrée était un `Right`.
- Une entrée qui n’est pas un `Either` est transmise telle quelle.

Le type de retour reflète le reclassement de chaque variante de l’union. Si le statut ne change pas, l’objet existant est conservé. Un changement de statut crée un nouveau résultat.

## Voir aussi

- [DEither.keepAsRightSelection](/fr/v1/api/lang/either/keepAsRightSelection) : choisir le statut de chaque information avec un objet exhaustif.
- [DEither.rightPipe](/fr/v1/api/lang/either/rightPipe) : composer des étapes qui propagent les `Left`.
