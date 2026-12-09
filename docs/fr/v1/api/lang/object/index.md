---
title: "Object - Référence API de Lang"
description: "Lire, vérifier et transformer les objets de @duplojs/lang avec DObject."
outline: [2, 3]
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "Lang"
  link: "/fr/v1/api/lang/"
next:
  text: "getProperty"
  link: "/fr/v1/api/lang/object/getProperty"
---

# Object

`DObject` propose des fonctions pour lire, vérifier et transformer les objets. Les transformations évitent de modifier la source, les formes curifiées facilitent la composition et le typage conserve les informations utiles lorsque possible.

## Comment faire les imports ?

Le sous-export donne accès aux fonctions du domaine et facilite le tree shaking. Le package principal expose aussi les namespaces `DObject` et `O`.

```ts
import * as DObject from "@duplojs/lang/object";
import { DObject } from "@duplojs/lang";
import { O } from "@duplojs/lang";
```

Ces imports sont des alternatives. Le nom du namespace importé peut être adapté dans chaque cas.

## Lire les propriétés et parcourir un objet

### [getProperty](/fr/v1/api/lang/object/getProperty)

Lit une propriété directe en conservant son type.

### [getDeepProperty](/fr/v1/api/lang/object/getDeepProperty)

Lit une propriété imbriquée à partir d’un chemin vérifié par TypeScript.

### [keys](/fr/v1/api/lang/object/keys)

Retourne les clés énumérables, y compris héritées, avec leurs types.

### [values](/fr/v1/api/lang/object/values)

Retourne les valeurs des propriétés propres énumérables avec l’union de leurs types.

### [countKeys](/fr/v1/api/lang/object/countKeys)

Compte les clés propres énumérables présentes à l’exécution.

## Vérifier et affiner un objet

### [hasKeys](/fr/v1/api/lang/object/hasKeys)

Vérifie que les propriétés sélectionnées sont définies et les rend obligatoires dans le type.

### [discriminate](/fr/v1/api/lang/object/discriminate)

Teste une propriété avec un prédicat et peut affiner son type dans l’objet.

### [isSimple](/fr/v1/api/lang/object/isSimple)

Vérifie si un objet est simple, sans affiner son type.

## Sélectionner et transformer les propriétés

### [pick](/fr/v1/api/lang/object/pick)

Crée un objet avec les propriétés sélectionnées.

### [omit](/fr/v1/api/lang/object/omit)

Crée un objet sans les propriétés sélectionnées.

### [transformProperty](/fr/v1/api/lang/object/transformProperty)

Transforme une propriété en conservant les autres.

### [transformProperties](/fr/v1/api/lang/object/transformProperties)

Transforme plusieurs propriétés en conservant les autres.

## Fusionner et remplacer les propriétés

### [assign](/fr/v1/api/lang/object/assign)

Fusionne des propriétés dans un nouvel objet, en adaptant les types des clés remplacées.

### [override](/fr/v1/api/lang/object/override)

Remplace des propriétés avec des valeurs compatibles, en ignorant les valeurs indéfinies.

### [deepOverride](/fr/v1/api/lang/object/deepOverride)

Remplace récursivement des valeurs en conservant les propriétés imbriquées non fournies.

## Construire un objet et manipuler ses entrées

### [to](/fr/v1/api/lang/object/to)

Construit un objet en appliquant plusieurs transformations à une même valeur.

### [entries](/fr/v1/api/lang/object/entries)

Retourne les propriétés sous forme d’entrées associant chaque clé à sa valeur typée.

### [entry](/fr/v1/api/lang/object/entry)

Construit une entrée en conservant les types de sa clé et de sa valeur.

### [fromEntries](/fr/v1/api/lang/object/fromEntries)

Construit un objet typé à partir d’une collection d’entrées.

### [discriminateEntryKey](/fr/v1/api/lang/object/discriminateEntryKey)

Teste la clé d’une entrée avec un prédicat et peut affiner son type.

### [discriminateEntryValue](/fr/v1/api/lang/object/discriminateEntryValue)

Teste la valeur d’une entrée avec un prédicat et peut affiner son type.
