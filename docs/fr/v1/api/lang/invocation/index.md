---
title: "Invocation - Référence API de Lang"
description: "Composer des traitements, exprimer leurs contrats et orchestrer leurs dépendances avec DInvocation."
outline: 2
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "Lang"
  link: "/fr/v1/api/lang/"
next:
  text: "Port"
  link: "/fr/v1/api/lang/invocation/port"
---

# Invocation

Invocation aide à organiser l'exécution d'une opération et à raccorder ses besoins aux traitements qui les satisfont. Il permet de décrire un parcours, ses dépendances et les garanties qu'il attend, afin de composer la logique d'une opération sans la lier directement aux moyens utilisés pour l'exécuter.

## Comment faire les imports ?

Le sous-export donne accès au domaine. Le package principal expose également les namespaces `DInvocation` et `I`.

```ts
import * as DInvocation from "@duplojs/lang/invocation";
import { DInvocation } from "@duplojs/lang";
import { I } from "@duplojs/lang";
```

Ces imports sont des alternatives.

## Fonctionnalités

### [Port](/fr/v1/api/lang/invocation/port)

Décrit une capacité attendue et permet de fournir une implémentation conforme à son contrat.

### [Reader](/fr/v1/api/lang/invocation/reader)

Déclare les dépendances d'un traitement à des ports ou à d'autres readers, puis construit ce traitement à partir de leurs implémentations.

### [Evidence](/fr/v1/api/lang/invocation/evidence)

Exprime dans les types une garantie de provenance et permet de l'exiger dans un contrat ou de retrouver une valeur qui la porte.

### [SignedFunction](/fr/v1/api/lang/invocation/signedFunction)

Identifie une fonction par un nom pour exiger une action particulière, au-delà de sa signature TypeScript.

### [withAdditionalResult](/fr/v1/api/lang/invocation/withAdditionalResult)

Permet d'implémenter une fonction dont le contrat a été étendu avec des résultats supplémentaires, par exemple des refus techniques.

### [Flow](/fr/v1/api/lang/invocation/flow)

Compose des étapes synchrones ou asynchrones et contrôle leur exécution, notamment pour filtrer les résultats, réessayer ou réguler les appels.

### [Workflow](/fr/v1/api/lang/invocation/workflow)

Décrit le parcours d'une opération et ses demandes extérieures, puis le consomme en fournissant les implémentations de ses effets.

### [Step](/fr/v1/api/lang/invocation/step)

Suspend un traitement en confiant une donnée et sa continuation à une couche appelante.

### [Resolver](/fr/v1/api/lang/invocation/resolver)

Associe une valeur à des actions requises et la restitue après leur exécution, ou retourne un refus.
