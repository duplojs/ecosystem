---
title: "DPrinter.renderParagraph | assembler un paragraphe"
description: "`DPrinter.renderParagraph` assemble des valeurs en les séparant par des fins de ligne et peut indenter chaque ligne du résultat."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "renderLine"
  link: "/fr/v1/api/lang/printer/renderLine"
next:
  text: "bold"
  link: "/fr/v1/api/lang/printer/bold"
---

# renderParagraph

`DPrinter.renderParagraph` assemble des valeurs en les séparant par des fins de ligne et peut indenter chaque ligne du résultat.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/printer/renderParagraph.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function renderParagraph(
	params: RenderParagraphParams,
): (
	values: readonly RenderInput[],
) => string;
```

### Signature directe

```ts
export function renderParagraph(
	values: readonly RenderInput[],
	params?: RenderParagraphParams,
): string;
```

### Types auxiliaires

```ts
export type RenderInput = string | boolean | null | undefined | readonly RenderInput[];

export interface RenderParagraphParams extends IndentParams {
	back?: Back;
}

interface IndentParams {
	indent?: Indent;
	indentLevel?: number;
}
```

`IndentParams` est le type interne qui regroupe les options d’indentation héritées par `RenderParagraphParams`.

## Paramètres

- `values` : tableau de valeurs `RenderInput`, éventuellement imbriquées. Les chaînes et `true` sont conservés, `true` devenant `"true"`. Les valeurs `false`, `null` et `undefined` sont ignorées. Une chaîne vide reste un élément.
- `params` : options facultatives de rendu :
  - `back` : fin de ligne insérée entre les éléments, `DPrinter.Back.LF` par défaut. `DPrinter.Back.CRLF` insère `"\r\n"`.
  - `indent` : unité d’indentation choisie parmi `DPrinter.Indent.tab`, `space1`, `space2`, `space3` et `space4`.
  - `indentLevel` : nombre de répétitions de l’unité, égal à `0` par défaut. Sans unité ou sans niveau positif, aucune indentation n’est ajoutée. Les fractions positives sont tronquées, les valeurs négatives ou non finies désactivent l’indentation.

## Valeur de retour

Retourne le paragraphe assemblé dans l’ordre des éléments. Un tableau sans valeur conservée produit `""`, même si une indentation est demandée.

## Points d’attention

L’indentation précède chaque ligne, y compris celles déjà présentes dans une chaîne et une ligne vide après un retour à la ligne final. Les fins de ligne présentes dans les valeurs sont conservées. `back` choisit seulement le séparateur inséré entre les éléments.


## Voir aussi

- [DPrinter.renderLine](/fr/v1/api/lang/printer/renderLine) : assembler des fragments avec un séparateur libre.
- [DPrinter.colorizedBold](/fr/v1/api/lang/printer/colorizedBold) : mettre en forme un titre du paragraphe.
