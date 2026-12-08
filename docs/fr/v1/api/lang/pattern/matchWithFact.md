---
title: "DPattern.matchWithFact | discriminer par identité"
description: "DPattern.matchWithFact sélectionne des traitements pour une union de facts identifiés."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "matchWithEntityOtherwise"
  link: "/fr/v1/api/lang/pattern/matchWithEntityOtherwise"
next:
  text: "matchWithFactOtherwise"
  link: "/fr/v1/api/lang/pattern/matchWithFactOtherwise"
---

# matchWithFact

`DPattern.matchWithFact` sélectionne un traitement pour chaque cas selon le nom du fact courant porté par `DModeling.factKind`.

Un fact représente une création ou une modification métier appliquée à une entité. Il porte un nom et un payload. La sélection porte sur le nom du fact courant, même si les variantes sont toutes associées à la même entité. TypeScript exige une branche pour chaque identifiant de l’union et refuse les clés étrangères. Chaque callback reçoit la variante associée à sa clé.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/matchWithFact.ts-->
```

`OrderEvent` réunit les commandes portant le fact courant `Shipped`, `Cancelled` ou `Returned`. Les facts du fichier importé mettent à jour l’état de la commande et lui associent leur payload.

<details>
<summary>Voir identifiedStructures/order.ts</summary>

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/identifiedStructures/order.ts-->
```

</details>

## Syntaxe

Ces signatures synthétiques omettent les calculs internes de contrôle des clés et d’inférence. `RequireSimpleIdentifier` représente ici une contrainte synthétique imposant des identifiants littéraux simples. Ce nom ne désigne pas un type public. Les clés étrangères sont refusées. Dans un `pipe`, placer l’appel curifié directement dans l’étape pour inférer ses types depuis l’entrée.

### Signature curifiée

```ts
export function matchWithFact<
	GenericInput extends DModeling.Fact,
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
export function matchWithFact<
	GenericInput extends DModeling.Fact,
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
- `matcher` : objet associant chaque identifiant possible à un callback. Chaque callback reçoit la variante correspondante et son payload typé en second argument.

## Valeur de retour

Retourne le résultat du callback choisi. Son type est l’union des types retournés par les branches. La forme curifiée retourne une fonction attendant `input`.

## Points d’attention

Les identifiants et la couverture sont vérifiés par TypeScript. Un identifiant typé seulement comme `string` ne suffit pas.

## Voir aussi

- [DPattern.matchWithFactOtherwise](/fr/v1/api/lang/pattern/matchWithFactOtherwise) : prévoir un traitement commun pour les autres variantes.
- [DModeling.Fact](/fr/v1/api/lang/modeling/fact) : définir un fait et l’appliquer à une entité.
