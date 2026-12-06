---
title: "DPrinter.bold | mettre du texte en gras"
description: "`DPrinter.bold` entoure une chaîne de codes ANSI pour demander son affichage en gras."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "renderParagraph"
  link: "/fr/v1/api/lang/printer/renderParagraph"
next:
  text: "colorized"
  link: "/fr/v1/api/lang/printer/colorized"
---

# bold

`DPrinter.bold` entoure une chaîne de codes ANSI pour demander son affichage en gras.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/printer/bold.ts-->
```

## Syntaxe

```ts
export function bold(
	input: string,
): string;
```

## Paramètres

- `input` : texte à mettre en gras.

## Valeur de retour

Retourne une chaîne contenant le code de gras, le texte fourni et un code de réinitialisation.

## Points d’attention

Le résultat contient des séquences ANSI. Un terminal compatible les interprète pour afficher le style, mais d’autres supports peuvent afficher ou conserver ces caractères. Le code de réinitialisation en fin de résultat remet les styles ANSI à leur état par défaut, sans restaurer un éventuel style englobant.


## Voir aussi

- [DPrinter.colorized](/fr/v1/api/lang/printer/colorized) : choisir une couleur.
- [DPrinter.colorizedBold](/fr/v1/api/lang/printer/colorizedBold) : combiner une couleur et le gras.
