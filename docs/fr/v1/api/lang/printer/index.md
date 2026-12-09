---
title: "Printer - Référence API de Lang"
description: "Assembler et mettre en forme du texte avec DPrinter."
outline: [2, 3]
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "Lang"
  link: "/fr/v1/api/lang/"
next:
  text: "renderLine"
  link: "/fr/v1/api/lang/printer/renderLine"
---

# Printer

`DPrinter` fournit les outils nécessaires pour construire et mettre en forme du texte. Il permet d’assembler des valeurs en lignes ou en paragraphes, de régler leur indentation et d’ajouter des styles ANSI à des chaînes.

Les fonctions de rendu parcourent les tableaux imbriqués. Elles ignorent `false`, `null` et `undefined`, tandis que `true` produit le texte `"true"`. Les constantes `Indent` et `Back` permettent de choisir l’unité d’indentation et la fin de ligne des paragraphes.

## Comment faire les imports ?

Le sous-export donne accès aux fonctions du domaine et facilite le tree shaking. Le package principal expose aussi le namespace `DPrinter`.

```ts
import * as DPrinter from "@duplojs/lang/printer";
import { DPrinter } from "@duplojs/lang";
```

Ces imports sont des alternatives. Le nom du namespace importé peut être adapté dans chaque cas.

## Assembler des lignes et des paragraphes

### [renderLine](/fr/v1/api/lang/printer/renderLine)

Assemble des valeurs en une ligne avec un séparateur configurable et une indentation en début de texte.

### [renderParagraph](/fr/v1/api/lang/printer/renderParagraph)

Assemble des valeurs en un paragraphe avec une fin de ligne configurable et une indentation par ligne.

## Mettre en forme avec des styles ANSI

### [bold](/fr/v1/api/lang/printer/bold)

Applique le style gras à une chaîne avec des codes ANSI.

### [colorized](/fr/v1/api/lang/printer/colorized)

Applique une couleur ANSI à une chaîne.

### [colorizedBold](/fr/v1/api/lang/printer/colorizedBold)

Applique une couleur ANSI et le style gras à une chaîne.

## Constantes

### [Constantes Printer](/fr/v1/api/lang/printer/constants)

Présente les constantes d’indentation, de fin de ligne, de tiret, etc.
