---
title: "Modeling - Référence API de Lang"
description: "Exprimer des modèles métier et leurs règles avec DModeling."
outline: [2, 3]
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "Lang"
  link: "/fr/v1/api/lang/"
next:
  text: "NewType"
  link: "/fr/v1/api/lang/modeling/newType"
---

# Modeling

Modeling aide à traduire les notions et les règles d'un métier en modèles TypeScript. Il permet de donner un sens aux données, de représenter les situations qu'elles décrivent et d'exprimer les conditions nécessaires aux opérations qui les font évoluer.

Ces modèles rendent les garanties métier disponibles dans les types. Par exemple, deux valeurs de même forme peuvent représenter des rôles distincts, et une opération peut exiger qu'une condition sur une entité ait été établie avant son appel. Les données peuvent être vérifiées à leur entrée dans le modèle, puis les garanties obtenues sont utilisées pour guider les traitements et détecter des usages incohérents dès la compilation.

Les règles métier et les vérifications qui établissent ces garanties restent à définir dans le modèle. Les types ne remplacent pas leur vérification à l'exécution.

## Comment faire les imports ?

Le sous-export donne accès au domaine. Le package principal expose également les namespaces `DModeling` et `M`.

```ts
import * as DModeling from "@duplojs/lang/modeling";
import { DModeling } from "@duplojs/lang";
import { M } from "@duplojs/lang";
```

Ces imports sont des alternatives.

## Fonctionnalités

### [NewType](/fr/v1/api/lang/modeling/newType)

Distingue une valeur par son rôle métier et peut lui associer des contraintes vérifiées.

### [TaggedObject](/fr/v1/api/lang/modeling/taggedObject)

Donne une identité à un objet pour distinguer ses variantes et reconnaître ses appartenances à des groupes.

### [Entity](/fr/v1/api/lang/modeling/entity)

Représente une entité métier par une identité et une structure stable au fil de son cycle de vie.

### [Flag](/fr/v1/api/lang/modeling/flag)

Porte la preuve d'une condition actuelle d'une entité afin de l'exiger dans une opération.

### [Fact](/fr/v1/api/lang/modeling/fact)

Définit la création ou la modification métier d'une entité et lui associe la trace du changement appliqué.
