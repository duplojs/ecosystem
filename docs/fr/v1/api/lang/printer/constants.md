---
title: "Constantes Printer - Référence API Printer"
description: "Constantes d’indentation, de fin de ligne et de tiret de DPrinter."
outline: 2
pageClass: docs-layout-api
prev:
  text: "colorizedBold"
  link: "/fr/v1/api/lang/printer/colorizedBold"
next:
  text: "Printer"
  link: "/fr/v1/api/lang/printer/"
---

# Constantes

## Indent

`DPrinter.Indent` regroupe les unités d’indentation utilisées par `renderLine` et `renderParagraph`. Chaque membre est une valeur de sélection : `tab` correspond à une tabulation et les membres `space1` à `space4` correspondent respectivement à une, deux, trois ou quatre espaces.

Cette énumération DuploJS expose notamment `toTuple` pour obtenir ses membres et `has` pour vérifier une valeur. Le type `DPrinter.Indent` représente l’union de ses valeurs.

```ts twoslash
<!--@include: @/examples/v1/api/lang/printer/constants/indent.ts-->
```

---

## Back

`DPrinter.Back` regroupe les fins de ligne proposées à `renderParagraph`. `LF` sélectionne un saut de ligne (`\n`) et `CRLF` un retour chariot suivi d’un saut de ligne (`\r\n`).

Cette énumération DuploJS expose les mêmes méthodes que `Indent`. Le type `DPrinter.Back` représente l’union de ses valeurs.

```ts twoslash
<!--@include: @/examples/v1/api/lang/printer/constants/back.ts-->
```

---

## dash

`DPrinter.dash` représente un tiret utilisable dans le texte assemblé.

```ts twoslash
<!--@include: @/examples/v1/api/lang/printer/constants/dash.ts-->
```
