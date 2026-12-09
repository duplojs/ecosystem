---
title: "Container - Référence API de Lang"
description: "Organiser des valeurs et contrôler l'exécution de tâches avec DContainer."
outline: [2, 3]
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "Lang"
  link: "/fr/v1/api/lang/"
next:
  text: "createCell"
  link: "/fr/v1/api/lang/container/createCell"
---

# Container

Container aide à organiser des données et des traitements dont l'état évolue au fil du temps. Il fournit des structures avec des règles d'accès et de manipulation adaptées au besoin, par exemple pour retrouver une information ou coordonner des opérations en cours.

Ces structures sont mutables : leurs méthodes font évoluer le conteneur existant. Certaines peuvent être exposées en lecture seule dans TypeScript, tout en reflétant les changements apportés à l'origine.

## Comment faire les imports ?

Le sous-export donne accès au domaine. Le package principal expose également les namespaces `DContainer` et `CT`.

```ts
import * as DContainer from "@duplojs/lang/container";
import { DContainer } from "@duplojs/lang";
import { CT } from "@duplojs/lang";
```

Ces imports sont des alternatives.

## Fonctions

### [createCell](/fr/v1/api/lang/container/createCell)

Crée une cellule dont la valeur peut être lue et remplacée.

### [createMap](/fr/v1/api/lang/container/createMap)

Crée un ensemble d'associations entre des clés uniques et leurs valeurs.

### [createSet](/fr/v1/api/lang/container/createSet)

Crée un ensemble de valeurs uniques dont la présence peut être vérifiée.

### [createStack](/fr/v1/api/lang/container/createStack)

Crée une pile qui retire les valeurs dans l'ordre inverse de leur ajout.

### [createCircularDoublyLinkedList](/fr/v1/api/lang/container/createCircularDoublyLinkedList)

Crée une liste circulaire dont les éléments peuvent être ajoutés, lus et retirés aux deux extrémités.

### [createQueue](/fr/v1/api/lang/container/createQueue)

Crée une file de tâches avec un nombre configurable d'exécutions simultanées.
