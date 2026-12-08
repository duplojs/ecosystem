---
title: "DPattern.matchWithEntityOtherwise | discriminer par identité"
description: "DPattern.matchWithEntityOtherwise sélectionne des traitements pour une union d’entités identifiées."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "matchWithEntity"
  link: "/fr/v1/api/lang/pattern/matchWithEntity"
next:
  text: "matchWithFact"
  link: "/fr/v1/api/lang/pattern/matchWithFact"
---

# matchWithEntityOtherwise

`DPattern.matchWithEntityOtherwise` sélectionne certains cas par le nom porté par `DModeling.entityKind` et confie les autres à un traitement commun.

Une entité Modeling représente un objet métier identifié par son nom. Ce nom, porté par un kind, sélectionne le traitement et non la forme des propriétés. Contrairement à `matchWithEntity`, cette variante ne demande pas de branche pour chaque identifiant. Le callback `otherwise` reçoit les variantes restantes.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/matchWithEntityOtherwise.ts-->
```

`Contact` réunit trois entités définies dans le fichier importé. `Customer` et `Partner` portent un nom, tandis que `Supplier` porte le nom de son entreprise.

<details>
<summary>Voir identifiedStructures/contacts.ts</summary>

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/identifiedStructures/contacts.ts-->
```

</details>

## Syntaxe

Ces signatures synthétiques omettent les calculs internes de contrôle des clés et d’inférence. `RequireSimpleIdentifier` représente ici une contrainte synthétique imposant des identifiants littéraux simples. Ce nom ne désigne pas un type public. `Remaining` représente les variantes dont l’identifiant n’a pas de callback. Une clé étrangère ou une propriété définie à `undefined` est refusée. Dans un `pipe`, placer l’appel curifié directement dans l’étape pour inférer ses types depuis l’entrée.

### Signature curifiée

```ts
export function matchWithEntityOtherwise<
	GenericInput extends DModeling.Entity,
	GenericMatcher extends Partial<Matcher<GenericInput>>,
	GenericOutput extends unknown,
>(
	matcher: GenericMatcher,
	otherwise: (
		value: Remaining<
			GenericInput,
			keyof GenericMatcher,
		>,
	) => GenericOutput,
): (
	input: GenericInput & RequireSimpleIdentifier<GenericInput>,
) => (
	| ReturnType<
		Extract<
			GenericMatcher[keyof GenericMatcher],
			DCommon.AnyFunction,
		>,
	>
	| GenericOutput
);
```

### Signature directe

```ts
export function matchWithEntityOtherwise<
	GenericInput extends DModeling.Entity,
	GenericMatcher extends Partial<Matcher<GenericInput>>,
	GenericOutput extends unknown,
>(
	input: GenericInput & RequireSimpleIdentifier<GenericInput>,
	matcher: GenericMatcher,
	otherwise: (
		value: Remaining<
			GenericInput,
			keyof GenericMatcher,
		>,
	) => GenericOutput,
): (
	| ReturnType<
		Extract<
			GenericMatcher[keyof GenericMatcher],
			DCommon.AnyFunction,
		>,
	>
	| GenericOutput
);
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
- `matcher` : objet associant certains identifiants à un callback. Chaque callback reçoit la variante correspondante.
- `otherwise` : callback appelé si aucun identifiant de `matcher` ne correspond. Il reçoit uniquement les variantes restantes.

## Valeur de retour

Retourne le résultat du callback choisi. Son type est l’union des types retournés par les branches et par `otherwise`. La forme curifiée retourne une fonction attendant `input`.

## Points d’attention

Les identifiants et la couverture sont vérifiés par TypeScript. Un identifiant typé seulement comme `string` ne suffit pas.

## Voir aussi

- [DPattern.matchWithEntity](/fr/v1/api/lang/pattern/matchWithEntity) : exiger un traitement pour chaque identifiant.
- [DModeling.Entity](/fr/v1/api/lang/modeling/entity) : définir une entité et ses types métier.
