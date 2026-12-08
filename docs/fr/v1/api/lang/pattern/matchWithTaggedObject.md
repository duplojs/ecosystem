---
title: "DPattern.matchWithTaggedObject | discriminer par identité"
description: "DPattern.matchWithTaggedObject sélectionne des traitements pour une union de tagged objects identifiés."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "matchWithNumberOtherwise"
  link: "/fr/v1/api/lang/pattern/matchWithNumberOtherwise"
next:
  text: "matchWithTaggedObjectOtherwise"
  link: "/fr/v1/api/lang/pattern/matchWithTaggedObjectOtherwise"
---

# matchWithTaggedObject

`DPattern.matchWithTaggedObject` sélectionne un traitement pour chaque cas selon le tag complet obtenu par `DModeling.getTagValue`.

Un tagged object est un objet portant une identité construite notamment par `DModeling.createTaggedObject`. La clé du traitement est la valeur complète du tag, y compris les éventuels préfixes de groupe. TypeScript exige une branche pour chaque identifiant de l’union et refuse les clés étrangères. Chaque callback reçoit la variante associée à sa clé.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/matchWithTaggedObject.ts-->
```

Les trois notifications ont chacune un tag et des données propres. Le callback `Email` reçoit uniquement la variante correspondante.

## Syntaxe

Ces signatures synthétiques omettent les calculs internes de contrôle des clés et d’inférence. `RequireSimpleIdentifier` représente ici une contrainte synthétique imposant des identifiants littéraux simples. Ce nom ne désigne pas un type public. Les clés étrangères sont refusées. Dans un `pipe`, placer l’appel curifié directement dans l’étape pour inférer ses types depuis l’entrée.

### Signature curifiée

```ts
export function matchWithTaggedObject<
	GenericInput extends DModeling.ObjectTag,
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
export function matchWithTaggedObject<
	GenericInput extends DModeling.ObjectTag,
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
- `matcher` : objet associant chaque identifiant possible à un callback. Chaque callback reçoit la variante correspondante.

## Valeur de retour

Retourne le résultat du callback choisi. Son type est l’union des types retournés par les branches. La forme curifiée retourne une fonction attendant `input`.

## Points d’attention

Les identifiants et la couverture sont vérifiés par TypeScript. Un identifiant typé seulement comme `string` ne suffit pas. Les clés sont les tags complets, pas les noms de groupes pris isolément.

## Voir aussi

- [DPattern.matchWithTaggedObjectOtherwise](/fr/v1/api/lang/pattern/matchWithTaggedObjectOtherwise) : prévoir un traitement commun pour les autres variantes.
- [DModeling.TaggedObject](/fr/v1/api/lang/modeling/taggedObject) : construire des objets taggés.
