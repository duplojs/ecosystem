---
title: "DCommon.createBuilder | référence API Common"
description: "DCommon.createBuilder configure un builder réutilisable et typé."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createEnum"
  link: "/fr/v1/api/lang/common/createEnum"
next:
  text: "createFormData"
  link: "/fr/v1/api/lang/common/createFormData"
---

# createBuilder

`DCommon.createBuilder` configure des méthodes réutilisables pour construire une valeur par étapes. Une interface décrit les méthodes et le type de l’accumulateur avant leur implémentation.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/createBuilder.ts-->
```

## Syntaxe

```ts
export function createBuilder<
	GenericBuilder extends Builder,
>(
	builderName: string,
): BuilderHandler<GenericBuilder>;
```

## Paramètres

- `builderName` : nom partagé par les configurations de ce builder.

## Valeur de retour

Retourne un handler. `set` associe une méthode déclarée à son implémentation et retourne le handler. `use` crée un builder à partir d’un accumulateur initial.

## Points d’attention

Chaque handler reçoit `args`, le tuple des arguments de la méthode, `accumulator` et `next`. Une méthode qui retourne le builder appelle `next` avec le nouvel accumulateur. Une méthode finale retourne directement son résultat. Les signatures déclarées contrôlent les arguments et les retours. Une méthode déclarée mais non configurée lève `MissingBuilderMethodsError` à son accès. Les configurations de même nom partagent leurs handlers, y compris entre appels à `createBuilder`.

## Voir aussi

- [DCommon.createEnum](/fr/v1/api/lang/common/createEnum) : construire une énumération typée.
