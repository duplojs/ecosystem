---
title: "DPrinter.renderLine | assembler des éléments sur une ligne"
description: "`DPrinter.renderLine` assemble des valeurs avec un séparateur configurable et peut indenter le début du texte."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Printer"
  link: "/fr/v1/api/lang/printer/"
next:
  text: "renderParagraph"
  link: "/fr/v1/api/lang/printer/renderParagraph"
---

# renderLine

`DPrinter.renderLine` assemble des valeurs avec un séparateur configurable et peut indenter le début du texte.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/printer/renderLine.ts-->
```

## Syntaxe

```ts
export function renderLine(
	values: readonly RenderInput[],
	params?: RenderLineParams,
): string;
```

### Types auxiliaires

```ts
export type RenderInput = string | boolean | null | undefined | readonly RenderInput[];

export interface RenderLineParams extends IndentParams {
	joinCharacter?: string;
}

interface IndentParams {
	indent?: Indent;
	indentLevel?: number;
}
```

`IndentParams` est le type interne qui regroupe les options d’indentation héritées par `RenderLineParams`.

## Paramètres

- `values` : tableau de valeurs `RenderInput`, éventuellement imbriquées. Les chaînes et `true` sont conservés, `true` devenant `"true"`. Les valeurs `false`, `null` et `undefined` sont ignorées. Une chaîne vide reste un élément.
- `params` : options facultatives de rendu :
  - `joinCharacter` : séparateur entre les éléments conservés, une espace par défaut. Une chaîne vide les assemble directement.
  - `indent` : unité d’indentation choisie parmi `DPrinter.Indent.tab`, `space1`, `space2`, `space3` et `space4`.
  - `indentLevel` : nombre de répétitions de l’unité, égal à `0` par défaut. Sans unité ou sans niveau positif, aucune indentation n’est ajoutée. Les fractions positives sont tronquées, les valeurs négatives ou non finies désactivent l’indentation.

## Valeur de retour

Retourne la chaîne assemblée dans l’ordre des éléments. Un tableau sans valeur conservée produit `""`, même si une indentation est demandée.

## Points d’attention

L’indentation est ajoutée une seule fois au début du résultat. Les retours à la ligne déjà présents dans les chaînes sont conservés sans indentation supplémentaire.


## Voir aussi

- [DPrinter.renderParagraph](/fr/v1/api/lang/printer/renderParagraph) : assembler et indenter plusieurs lignes.
- [DPrinter.bold](/fr/v1/api/lang/printer/bold) : mettre en valeur un fragment.
