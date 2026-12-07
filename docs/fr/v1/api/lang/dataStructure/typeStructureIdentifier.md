---
title: "DDataStructure.typeStructureIdentifier | référence API DataStructure"
description: "DDataStructure.typeStructureIdentifier : Identifie une structure de type à partir du kind de son type et affine son type TypeScript."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "constraintIdentifier"
  link: "/fr/v1/api/lang/dataStructure/constraintIdentifier"
next:
  text: "createErrorInterpreter"
  link: "/fr/v1/api/lang/dataStructure/createErrorInterpreter"
---

# typeStructureIdentifier

`DDataStructure.typeStructureIdentifier` identifie une structure de type à partir du kind de son type et affine son type TypeScript. Cette fonction aide un utilitaire qui reçoit une `Structure` générique à accéder aux informations propres au type identifié.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/typeStructureIdentifier/index.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function typeStructureIdentifier<
	GenericTypeKindHandler extends DArray.Unwrap<Parameters<typeof typeIdentifier>[1]>,
>(
	typeKind: GenericTypeKindHandler | GenericTypeKindHandler[],
): (structure: Structure) => structure is TypeStructure<
	TypeValue<Extract<Types, DKind.Kind<GenericTypeKindHandler>>>
>;
```

### Signature directe

```ts
export function typeStructureIdentifier<
	GenericTypeKindHandler extends DArray.Unwrap<Parameters<typeof typeIdentifier>[1]>,
>(
	structure: Structure,
	typeKind: GenericTypeKindHandler | GenericTypeKindHandler[],
): structure is TypeStructure<
	TypeValue<Extract<Types, DKind.Kind<GenericTypeKindHandler>>>
>;
```

## Paramètres

- `structure` : structure générique à identifier.
- `typeKind` : kind de type recherché ou tableau de kinds. Tous les kinds indiqués doivent être présents. Un tableau vide ne filtre aucun kind de type.

## Valeur de retour

Retourne un prédicat de type. Si la structure est une `TypeStructure` dont le type porte tous les kinds indiqués, le résultat est `true` et TypeScript affine la structure en `TypeStructure` de la valeur correspondante pour un kind donné. La limite avec plusieurs kinds est présentée ci-dessous. Sinon, le résultat est `false`.

## Points d’attention

La fonction inspecte le kind du type contenu dans la structure. Elle ne valide pas de donnée, ne résout pas une structure `lazy` et ne parcourt pas une union de structures. La forme curifiée fournit un prédicat utilisable en composition. Contrairement à la combinaison de `structureIdentifier` et `typeIdentifier`, elle affine directement le type de la structure englobante à partir du type identifié.

## Exemples complémentaires

### Exiger plusieurs kinds sur un type

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/typeStructureIdentifier/multiple.ts-->
```

Les kinds indiqués sont cumulatifs. Si aucun type ne peut porter simultanément les kinds demandés, le type de valeur obtenu est `never`. Pour distinguer des alternatives, effectuer des vérifications séparées.

## Voir aussi

- [DDataStructure.typeIdentifier](/fr/v1/api/lang/dataStructure/typeIdentifier) : identifier le type contenu dans une structure.
- [DDataStructure.structureIdentifier](/fr/v1/api/lang/dataStructure/structureIdentifier) : identifier la nature de la structure elle-même.
- [DDataStructure.isUndefinedStructure](/fr/v1/api/lang/dataStructure/isUndefinedStructure) : identifier précisément la structure `undefined`.
- [Kind](/fr/v1/api/lang/kind/) : comprendre les kinds et leur identification.
