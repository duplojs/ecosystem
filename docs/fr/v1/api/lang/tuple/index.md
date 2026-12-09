---
title: "Tuple - Référence API de Lang"
description: "Construire et transformer des tuples avec DTuple."
outline: [2, 3]
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "Lang"
  link: "/fr/v1/api/lang/"
next:
  text: "from"
  link: "/fr/v1/api/lang/tuple/from"
---

# Tuple

Un tuple décrit des positions dont les types et le nombre peuvent être connus. `DTuple` exploite cette structure pour compléter les fonctions de [DArray](/fr/v1/api/lang/array/), destinées aux tableaux en général.

## Comment faire les imports ?

Le sous-export donne accès aux fonctions du domaine et facilite le tree shaking. Le package principal expose aussi les namespaces `DTuple` et `T`.

```ts
import * as DTuple from "@duplojs/lang/tuple";
import { DTuple } from "@duplojs/lang";
import { T } from "@duplojs/lang";
```

Ces imports sont des alternatives. Le nom du namespace importé peut être adapté dans chaque cas.

## Fonctions

### [from](/fr/v1/api/lang/tuple/from)

Interprète les garanties de longueur d’un tableau comme des positions de tuple, sans copier la source.

### [map](/fr/v1/api/lang/tuple/map)

Transforme les éléments d’un tuple non vide en conservant sa structure de positions.
