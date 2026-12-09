---
title: "Kind - Référence API de Lang"
description: "Identifier et distinguer des objets avec les kinds de @duplojs/lang."
outline: [2, 3]
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "Lang"
  link: "/fr/v1/api/lang/"
next:
  text: "create"
  link: "/fr/v1/api/lang/kind/create"
---

# Kind

Un kind est une marque nommée qui donne une identité à un objet. Il permet de reconnaître des objets qui partagent un rôle, même lorsque leurs autres propriétés diffèrent, puis de distinguer des variantes et d'accéder aux informations associées à cette marque.

`DKind.create` crée un gestionnaire pour un nom. Sa méthode `addTo` retourne une copie de l'objet avec le kind et une valeur associée, par exemple `null` pour une simple marque. Plusieurs gestionnaires peuvent ainsi marquer le même objet. En JavaScript, chaque kind est une propriété dont la clé textuelle commence par `@duplojs/lang/kind/`. Par exemple, deux kinds nommés `message` et `priority` peuvent produire cette structure :

```ts
{
  text: "Hello",
  "@duplojs/lang/kind/message": null,
  "@duplojs/lang/kind/priority": 2,
}
```

Dans les types TypeScript, `Kind` représente ces marques sous une clé de type `unique symbol`. Cette représentation sert au typage. La propriété réellement ajoutée à l'objet utilise bien la clé textuelle illustrée ci-dessus.

Le gestionnaire vérifie la présence de sa clé avec `has` et lit la valeur associée avec `getValue`. Les prédicats du domaine peuvent aussi vérifier plusieurs kinds et aider TypeScript à distinguer les variantes d'une union. La vérification porte sur la présence des clés, elle ne valide pas leur contenu.

Les kinds servent dans plusieurs domaines de DuploJS pour reconnaître leurs structures de façon cohérente. Par exemple, les objets Either utilisent plusieurs kinds pour porter notamment leur statut, leur information et leur valeur. Il est rarement nécessaire de manipuler directement ces marques pour utiliser ces domaines.

## Comment faire les imports ?

Le sous-export donne accès au domaine. Le package principal expose également le namespace `DKind`.

```ts
import * as DKind from "@duplojs/lang/kind";
import { DKind } from "@duplojs/lang";
```

Ces imports sont des alternatives.

## Fonctions

### [create](/fr/v1/api/lang/kind/create)

Créer un gestionnaire pour associer un kind et sa valeur à un objet.

### [createNamespace](/fr/v1/api/lang/kind/createNamespace)

Créer des kinds regroupés dans un espace de noms.

### [isRuntimeKey](/fr/v1/api/lang/kind/isRuntimeKey)

Reconnaître le préfixe d’une clé de kind à l’exécution.

### [has](/fr/v1/api/lang/kind/has)

Vérifier la présence de tous les kinds demandés.

### [hasSome](/fr/v1/api/lang/kind/hasSome)

Vérifier la présence d’au moins un des kinds demandés.

### [createKindIdentifier](/fr/v1/api/lang/kind/createKindIdentifier)

Créer un prédicat adapté à une famille de types et à ses variantes.

### [parentClass](/fr/v1/api/lang/kind/parentClass)

Créer une classe parente dont les instances portent un kind.
