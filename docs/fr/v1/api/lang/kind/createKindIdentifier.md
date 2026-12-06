---
title: "DKind.createKindIdentifier | Créer un prédicat adapté à une famille de types et à ses variantes"
description: "Créer un prédicat adapté à une famille de types et à ses variantes."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "hasSome"
  link: "/fr/v1/api/lang/kind/hasSome"
next:
  text: "parentClass"
  link: "/fr/v1/api/lang/kind/parentClass"
---

# createKindIdentifier

`DKind.createKindIdentifier` crée un prédicat pour reconnaître les variantes d'une famille d'objets marqués. Contrairement à un simple test sur une union déjà connue, il peut aussi affiner un type parent vers les variantes déclarées à la création.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/kind/createKindIdentifier.ts-->
```

## Syntaxe

```ts
export function createKindIdentifier<
	GenericParent extends Kind<Handler>,
	GenericChildren extends GenericParent,
>(): KindIdentifier<GenericParent, GenericChildren>;
```

## Paramètres

- `GenericParent` : type commun portant un kind.
- `GenericChildren` : union des variantes compatibles avec ce parent.

## Valeur de retour

Retourne un prédicat utilisable sous les formes `identifier(input, kind)` et `identifier(kind)(input)`. `kind` est un gestionnaire des variantes déclarées ou un tableau de ces gestionnaires. Avec un tableau, toutes les clés doivent être présentes, et un tableau vide réussit.

À l'exécution, seules les clés demandées sont vérifiées. Le parent et les propriétés propres aux variantes ne sont pas validés. TypeScript utilise les types parent et enfants déclarés pour affiner l'entrée dans la branche vraie. Ils doivent donc décrire fidèlement les objets que l'application construit.

## Voir aussi

- [DKind.has](/fr/v1/api/lang/kind/has) : vérifier la présence de tous les kinds demandés.
- [DKind.create](/fr/v1/api/lang/kind/create) : créer un gestionnaire pour associer un kind et sa valeur à un objet.
