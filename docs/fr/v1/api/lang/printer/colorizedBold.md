---
title: "DPrinter.colorizedBold | colorer du texte en gras"
description: "`DPrinter.colorizedBold` combine une couleur ANSI et le gras pour mettre une chaîne en valeur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "colorized"
  link: "/fr/v1/api/lang/printer/colorized"
next:
  text: "Constantes Printer"
  link: "/fr/v1/api/lang/printer/constants"
---

# colorizedBold

`DPrinter.colorizedBold` combine une couleur ANSI et le gras pour mettre une chaîne en valeur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/printer/colorizedBold.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function colorizedBold<
	GenericInput extends string,
>(
	color: Colors,
): (
	input: GenericInput,
) => string;
```

### Signature directe

```ts
export function colorizedBold<
	GenericInput extends string,
>(
	input: GenericInput,
	color: Colors,
): string;
```

## Paramètres

- `input` : texte à mettre en forme.
- `color` : couleur ANSI choisie parmi `"red"`, `"green"`, `"yellow"`, `"blue"`, `"magenta"`, `"cyan"` et `"gray"`.

## Valeur de retour

Retourne une chaîne contenant les codes de gras et de couleur autour du texte, suivis de leurs codes de réinitialisation. La forme curifiée reçoit la couleur puis retourne une fonction qui reçoit le texte.

## Points d’attention

Le résultat contient des séquences ANSI. Un terminal compatible les interprète pour afficher le style, mais d’autres supports peuvent afficher ou conserver ces caractères. Le code de réinitialisation en fin de résultat remet les styles ANSI à leur état par défaut, sans restaurer un éventuel style englobant.


## Voir aussi

- [DPrinter.colorized](/fr/v1/api/lang/printer/colorized) : appliquer une couleur seule.
- [DPrinter.renderParagraph](/fr/v1/api/lang/printer/renderParagraph) : assembler un texte comprenant des fragments mis en forme.
