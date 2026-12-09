---
title: "DPrinter.colorized - Référence API Printer"
description: "DPrinter.colorized entoure une chaîne de codes ANSI pour demander son affichage dans une couleur donnée."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "bold"
  link: "/fr/v1/api/lang/printer/bold"
next:
  text: "colorizedBold"
  link: "/fr/v1/api/lang/printer/colorizedBold"
---

# colorized

`DPrinter.colorized` entoure une chaîne de codes ANSI pour demander son affichage dans une couleur donnée.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/printer/colorized.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function colorized<
	GenericInput extends string,
>(
	color: Colors,
): (
	input: GenericInput,
) => string;
```

### Signature directe

```ts
export function colorized<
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

Retourne une chaîne contenant le code de couleur, le texte fourni et un code de réinitialisation. La forme curifiée reçoit la couleur puis retourne une fonction qui reçoit le texte.

## Points d’attention

Le résultat contient des séquences ANSI. Un terminal compatible les interprète pour afficher le style, mais d’autres supports peuvent afficher ou conserver ces caractères. Le code de réinitialisation en fin de résultat remet les styles ANSI à leur état par défaut, sans restaurer un éventuel style englobant.


## Voir aussi

- [DPrinter.bold](/fr/v1/api/lang/printer/bold) : appliquer le gras seul.
- [DPrinter.colorizedBold](/fr/v1/api/lang/printer/colorizedBold) : combiner une couleur et le gras.
