---
title: "DPattern.matchWithTaggedObjectOtherwise | discriminer par identité"
description: "DPattern.matchWithTaggedObjectOtherwise sélectionne des traitements pour une union de tagged objects identifiés."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "matchWithTaggedObject"
  link: "/fr/v1/api/lang/pattern/matchWithTaggedObject"
next:
  text: "matchWithEntity"
  link: "/fr/v1/api/lang/pattern/matchWithEntity"
---

# matchWithTaggedObjectOtherwise

`DPattern.matchWithTaggedObjectOtherwise` sélectionne certains cas par le tag complet obtenu par `DModeling.getTagValue` et confie les autres à un traitement commun.

Un tagged object est un objet portant une identité construite notamment par `DModeling.createTaggedObject`. La clé du traitement est la valeur complète du tag, y compris les éventuels préfixes de groupe. Contrairement à `matchWithTaggedObject`, cette variante ne demande pas de branche pour chaque identifiant. Le callback `otherwise` reçoit les variantes restantes.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/matchWithTaggedObjectOtherwise.ts-->
```

Les trois notifications ont chacune un tag et des données propres. Le callback `Email` reçoit uniquement la variante correspondante.

## Syntaxe

Ces signatures synthétiques omettent les calculs internes de contrôle des clés et d’inférence. `RequireSimpleIdentifier` représente ici une contrainte synthétique imposant des identifiants littéraux simples. Ce nom ne désigne pas un type public. `Remaining` représente les variantes dont l’identifiant n’a pas de callback. Une clé étrangère ou une propriété définie à `undefined` est refusée. Dans un `pipe`, placer l’appel curifié directement dans l’étape pour inférer ses types depuis l’entrée.

### Signature curifiée

```ts
export function matchWithTaggedObjectOtherwise<
	GenericInput extends DModeling.ObjectTag,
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
export function matchWithTaggedObjectOtherwise<
	GenericInput extends DModeling.ObjectTag,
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
	GenericInput extends DModeling.ObjectTag,
> = {
	[
		TaggedObject in GenericInput as DModeling.GetTagValue<TaggedObject>
	]: (
		value: TaggedObject,
	) => unknown;
};
```

## Paramètres

- `input` : tagged object ou union de variantes dont les identifiants sont des chaînes littérales simples. Dans la forme curifiée, la valeur est transmise à la fonction retournée.
- `matcher` : objet associant certains identifiants à un callback. Chaque callback reçoit la variante correspondante.
- `otherwise` : callback appelé si aucun identifiant de `matcher` ne correspond. Il reçoit uniquement les variantes restantes.

## Valeur de retour

Retourne le résultat du callback choisi. Son type est l’union des types retournés par les branches et par `otherwise`. La forme curifiée retourne une fonction attendant `input`.

## Points d’attention

Les identifiants et la couverture sont vérifiés par TypeScript. Un identifiant typé seulement comme `string` ne suffit pas. Les clés sont les tags complets, pas les noms de groupes pris isolément.

## Voir aussi

- [DPattern.matchWithTaggedObject](/fr/v1/api/lang/pattern/matchWithTaggedObject) : exiger un traitement pour chaque identifiant.
- [DModeling.TaggedObject](/fr/v1/api/lang/modeling/taggedObject) : construire des objets taggés.
