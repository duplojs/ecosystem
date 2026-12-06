---
title: "DKind.isRuntimeKey | Reconnaître le préfixe d’une clé de kind à l’exécution"
description: "Reconnaître le préfixe d’une clé de kind à l’exécution."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createNamespace"
  link: "/fr/v1/api/lang/kind/createNamespace"
next:
  text: "has"
  link: "/fr/v1/api/lang/kind/has"
---

# isRuntimeKey

`DKind.isRuntimeKey` reconnaît les chaînes qui commencent par le préfixe utilisé pour les propriétés de kind. Cette fonction est utile lors de l'inspection des clés d'un objet.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/kind/isRuntimeKey.ts-->
```

## Syntaxe

```ts
export function isRuntimeKey(
	value: string,
): boolean;
```

## Paramètres

- `value` : chaîne à examiner.

## Valeur de retour

Retourne `true` si la chaîne commence par `@duplojs/lang/kind/`, sinon `false`. Le reste de la chaîne n'est pas vérifié et le résultat ne prouve pas qu'un objet porte un kind particulier.

## Voir aussi

- [DKind.create](/fr/v1/api/lang/kind/create) : créer un gestionnaire pour associer un kind et sa valeur à un objet.
- [DKind.has](/fr/v1/api/lang/kind/has) : vérifier la présence de tous les kinds demandés.
