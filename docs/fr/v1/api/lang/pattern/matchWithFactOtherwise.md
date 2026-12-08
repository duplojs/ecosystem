---
title: "DPattern.matchWithFactOtherwise | discriminer par identité"
description: "DPattern.matchWithFactOtherwise sélectionne des traitements pour une union de facts identifiés."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "matchWithFact"
  link: "/fr/v1/api/lang/pattern/matchWithFact"
next:
  text: "matchWithError"
  link: "/fr/v1/api/lang/pattern/matchWithError"
---

# matchWithFactOtherwise

`DPattern.matchWithFactOtherwise` sélectionne certains cas par le nom du fact courant porté par `DModeling.factKind` et confie les autres à un traitement commun.

Un fact représente une création ou une modification métier appliquée à une entité. Il porte un nom et un payload. La sélection porte sur le nom du fact courant, même si les variantes sont toutes associées à la même entité. Contrairement à `matchWithFact`, cette variante ne demande pas de branche pour chaque identifiant. Le callback `otherwise` reçoit les variantes restantes.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/matchWithFactOtherwise.ts-->
```

`OrderEvent` réunit les commandes portant le fact courant `Shipped`, `Cancelled` ou `Returned`. Les facts du fichier importé mettent à jour l’état de la commande et lui associent leur payload.

<details>
<summary>Voir identifiedStructures/order.ts</summary>

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/identifiedStructures/order.ts-->
```

</details>

## Syntaxe

Ces signatures synthétiques omettent les calculs internes de contrôle des clés et d’inférence. `RequireSimpleIdentifier` représente ici une contrainte synthétique imposant des identifiants littéraux simples. Ce nom ne désigne pas un type public. `Remaining` représente les variantes dont l’identifiant n’a pas de callback. Une clé étrangère ou une propriété définie à `undefined` est refusée. Dans un `pipe`, placer l’appel curifié directement dans l’étape pour inférer ses types depuis l’entrée.

### Signature curifiée

```ts
export function matchWithFactOtherwise<
	GenericInput extends DModeling.Fact,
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
export function matchWithFactOtherwise<
	GenericInput extends DModeling.Fact,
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
	GenericInput extends DModeling.Fact,
> = {
	[Fact in GenericInput as DModeling.GetFactName<Fact>]: (
		value: Fact,
		payload: DModeling.GetFactPayload<Fact>,
	) => unknown;
};
```

## Paramètres

- `input` : fact ou union de variantes dont les identifiants sont des chaînes littérales simples. Dans la forme curifiée, la valeur est transmise à la fonction retournée.
- `matcher` : objet associant certains identifiants à un callback. Chaque callback reçoit la variante correspondante et son payload typé en second argument.
- `otherwise` : callback appelé si aucun identifiant de `matcher` ne correspond. Il reçoit uniquement les variantes restantes et non un second argument de payload.

## Valeur de retour

Retourne le résultat du callback choisi. Son type est l’union des types retournés par les branches et par `otherwise`. La forme curifiée retourne une fonction attendant `input`.

## Points d’attention

Les identifiants et la couverture sont vérifiés par TypeScript. Un identifiant typé seulement comme `string` ne suffit pas.

## Voir aussi

- [DPattern.matchWithFact](/fr/v1/api/lang/pattern/matchWithFact) : exiger un traitement pour chaque identifiant.
- [DModeling.Fact](/fr/v1/api/lang/modeling/fact) : définir un fait et l’appliquer à une entité.
