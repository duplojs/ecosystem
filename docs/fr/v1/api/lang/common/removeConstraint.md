---
title: "DCommon.removeConstraint | référence API Common"
description: "DCommon.removeConstraint retire les contraintes de typage DuploJS du type d'une valeur. Il permet de retrouver sa forme sous-jacente lorsque les garanties ne sont plus nécessaires dans le contrat."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createConstraintFactory"
  link: "/fr/v1/api/lang/common/createConstraintFactory"
next:
  text: "shameOnYou"
  link: "/fr/v1/api/lang/common/shameOnYou"
---

# removeConstraint

`DCommon.removeConstraint` retire les contraintes de typage DuploJS du type d'une valeur. Il permet de retrouver sa forme sous-jacente lorsque les garanties ne sont plus nécessaires dans le contrat.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/removeConstraint.ts-->
```

## Syntaxe

```ts
export function removeConstraint<
	GenericValue extends unknown,
>(
	value: GenericValue,
): GenericValue extends unknown
	? RemoveConstraint<GenericValue>
	: never;
```

## Paramètres

- `value` : valeur dont le type peut porter des contraintes DuploJS.

## Valeur de retour

Retourne la même valeur, sans les contraintes DuploJS portées au premier niveau de son type. La forme de base et les informations qui ne sont pas ces contraintes restent disponibles. Pour une union, le retrait s'applique à chaque branche. La fonction ne modifie pas la valeur et ne parcourt pas ses propriétés à l'exécution. Elle ne retire pas récursivement les contraintes des propriétés dans le type.

## Voir aussi

- [DCommon.createConstraintFactory](/fr/v1/api/lang/common/createConstraintFactory) : déclarer une valeur avec des contraintes prouvées.
- [NewType](/fr/v1/api/lang/modeling/newType) : distinguer identité métier et validation.
