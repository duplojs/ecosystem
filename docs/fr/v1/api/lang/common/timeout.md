---
title: "DCommon.timeout - Référence API Common"
description: "DCommon.timeout crée une promesse résolue par un minuteur après un délai demandé."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createExternalPromise"
  link: "/fr/v1/api/lang/common/createExternalPromise"
next:
  text: "useAsyncRetry"
  link: "/fr/v1/api/lang/common/useAsyncRetry"
---

# timeout

`DCommon.timeout` crée une promesse résolue par un minuteur après un délai demandé.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/timeout.ts-->
```

## Syntaxe

```ts
export function timeout(
	milliSeconds?: number,
): Promise<void>;
```

## Paramètres

- `milliSeconds` : délai transmis à `setTimeout`, en millisecondes. Il est facultatif.

## Valeur de retour

Retourne une promesse résolue sans valeur lorsque le minuteur est exécuté. Le délai ne garantit pas une durée exacte ni un ordre précis avec d’autres tâches. La fonction ne limite pas la durée d’une autre opération.

## Voir aussi

- [DCommon.useAsyncRetry](/fr/v1/api/lang/common/useAsyncRetry) : répéter une opération avec une pause entre les essais.
