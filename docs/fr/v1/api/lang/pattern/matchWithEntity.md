---
title: "DPattern.matchWithEntity | discriminer par identité"
description: "DPattern.matchWithEntity sélectionne des traitements pour une union d’entités identifiées."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "matchWithTaggedObjectOtherwise"
  link: "/fr/v1/api/lang/pattern/matchWithTaggedObjectOtherwise"
next:
  text: "matchWithEntityOtherwise"
  link: "/fr/v1/api/lang/pattern/matchWithEntityOtherwise"
---

# matchWithEntity

`DPattern.matchWithEntity` sélectionne un traitement pour chaque cas selon le nom porté par `DModeling.entityKind`.

Une entité Modeling représente un objet métier identifié par son nom. Ce nom, porté par un kind, sélectionne le traitement et non la forme des propriétés. TypeScript exige une branche pour chaque identifiant de l’union et refuse les clés étrangères. Chaque callback reçoit la variante associée à sa clé.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/matchWithEntity.ts-->
```

`Contact` réunit trois entités définies dans le fichier importé. `Customer` et `Partner` portent un nom, tandis que `Supplier` porte le nom de son entreprise.

<details>
<summary>Voir identifiedStructures/contacts.ts</summary>

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/identifiedStructures/contacts.ts-->
```

</details>

## Syntaxe

Ces signatures synthétiques omettent les calculs internes de contrôle des clés et d’inférence. `RequireSimpleIdentifier` représente ici une contrainte synthétique imposant des identifiants littéraux simples. Ce nom ne désigne pas un type public. Les clés étrangères sont refusées. Dans un `pipe`, placer l’appel curifié directement dans l’étape pour inférer ses types depuis l’entrée.

### Signature curifiée

```ts
export function matchWithEntity<
	GenericInput extends DModeling.Entity,
	GenericMatcher extends Matcher<GenericInput>,
>(
	matcher: GenericMatcher,
): (
	input: GenericInput & RequireSimpleIdentifier<GenericInput>,
) => ReturnType<
	Extract<
		GenericMatcher[keyof GenericMatcher],
		DCommon.AnyFunction,
	>,
>;
```

### Signature directe

```ts
export function matchWithEntity<
	GenericInput extends DModeling.Entity,
	GenericMatcher extends Matcher<GenericInput>,
>(
	input: GenericInput & RequireSimpleIdentifier<GenericInput>,
	matcher: GenericMatcher,
): ReturnType<
	Extract<
		GenericMatcher[keyof GenericMatcher],
		DCommon.AnyFunction,
	>,
>;
```

### Type auxiliaire

```ts
type Matcher<
	GenericInput extends DModeling.Entity,
> = {
	[
		Entity in GenericInput as DModeling.GetEntityName<Entity>
	]: (
		value: Entity,
	) => unknown;
};
```

## Paramètres

- `input` : entité ou union de variantes dont les identifiants sont des chaînes littérales simples. Dans la forme curifiée, la valeur est transmise à la fonction retournée.
- `matcher` : objet associant chaque identifiant possible à un callback. Chaque callback reçoit la variante correspondante.

## Valeur de retour

Retourne le résultat du callback choisi. Son type est l’union des types retournés par les branches. La forme curifiée retourne une fonction attendant `input`.

## Points d’attention

Les identifiants et la couverture sont vérifiés par TypeScript. Un identifiant typé seulement comme `string` ne suffit pas.

## Voir aussi

- [DPattern.matchWithEntityOtherwise](/fr/v1/api/lang/pattern/matchWithEntityOtherwise) : prévoir un traitement commun pour les autres variantes.
- [DModeling.Entity](/fr/v1/api/lang/modeling/entity) : définir une entité et ses types métier.
