---
title: "DDataStructure.object | référence API DataStructure"
description: "DDataStructure.object : décrit un objet dont chaque propriété possède sa propre structure."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "literal"
  link: "/fr/v1/api/lang/dataStructure/literal"
next:
  text: "array"
  link: "/fr/v1/api/lang/dataStructure/array"
---

# object

`DDataStructure.object` décrit un objet dont chaque propriété possède sa propre structure. Les structures peuvent être réutilisées et imbriquées pour construire des contrats plus riches.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/object/index.ts-->
```

## Syntaxe

```ts
export function object<
	GenericShape extends ShapeObjectStructure,
	const GenericConstraints extends readonly Constraint<
		ShapeObjectStructureValue<GenericShape>
	>[] = readonly [],
>(
	shape: GenericShape,
	constraints?: GenericConstraints,
): NoInfer<ObjectStructure<
	ShapeObjectStructureValue<GenericShape>,
	readonly [...GenericConstraints]
>>;
```

## Paramètres

- `shape` : objet associant chaque nom de propriété à sa structure. Une propriété qui accepte `undefined` devient facultative dans le type inféré.
- `constraints` : contraintes appliquées à l’objet entier, en complément de celles de ses propriétés. Aucune par défaut.

## Valeur de retour

Retourne une `ObjectStructure`. `StructureValue` extrait un objet dont les propriétés sont en lecture seule et portent les types des structures associées.

## Points d’attention

`is` et `check` vérifient un objet simple et refusent les propriétés supplémentaires ainsi que les clés symboles. Ils vérifient chaque propriété décrite, y compris les propriétés absentes dont la valeur est alors `undefined`.

`check` retourne un résultat identifié par `check-success` ou `check-error`. En cas d’échec, l’erreur contient les détails de la validation et peut être transmise à un interpréteur d’erreurs. `is` convient lorsqu’un simple booléen suffit.

`parse` reconstruit un nouvel objet à partir des seules propriétés décrites. Il ignore les propriétés supplémentaires et omet les propriétés dont le résultat est `undefined`. Les structures imbriquées effectuent elles aussi leur parsing. `parse` peut recevoir des codecs en second argument pour convertir les valeurs. Il retourne un `Either`, comme `check`, avec une erreur si la reconstruction ou la validation échoue.

Le second paramètre de `object` configure des contraintes sur l’objet entier. Il ne modifie pas la politique des propriétés supplémentaires. Le choix entre vérification stricte et reconstruction dépend de la méthode appelée.

## Exemples complémentaires

### Composer des propriétés imbriquées et optionnelles

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/object/nested.ts-->
```

### Reconstruire un objet sans ses propriétés supplémentaires

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/object/parse.ts-->
```

## Voir aussi

- [DDataStructure.array](/fr/v1/api/lang/dataStructure/array) : Décrire une collection de structures.
- [DDataStructure.optional](/fr/v1/api/lang/dataStructure/optional) : Autoriser l’absence d’une propriété.
- [DDataStructure.record](/fr/v1/api/lang/dataStructure/record) : Décrire des propriétés dont les noms ne sont pas connus à l’avance.
- [DDataStructure.createErrorInterpreter](/fr/v1/api/lang/dataStructure/createErrorInterpreter) : Interpréter les erreurs de validation.
