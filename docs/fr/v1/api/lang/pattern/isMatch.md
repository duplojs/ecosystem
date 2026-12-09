---
title: "DPattern.isMatch - Référence API Pattern"
description: "Vérifier une valeur avec un motif et affiner son type grâce à DPattern.isMatch."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "whenNot"
  link: "/fr/v1/api/lang/pattern/whenNot"
next:
  text: "union"
  link: "/fr/v1/api/lang/pattern/union"
---

# isMatch

`DPattern.isMatch` vérifie si une valeur correspond à un motif et expose le résultat comme un prédicat de type. Il permet d'utiliser une vérification structurelle dans un `if`, un filtre ou une fonction qui attend un prédicat, sans construire de traitement de pattern matching complet.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/isMatch/index.ts-->
```

<details>
<summary>Voir isMatch/response.ts</summary>

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/isMatch/response.ts-->
```

</details>

Le motif recherche une chaîne dans `data.downloadUrl`. Si la réponse correspond, TypeScript reconnaît la variante contenant `data` et conserve sa propriété `size`. Sinon, il reconnaît ici la réponse contenant `error`. Le motif ne demande pas de décrire toutes les propriétés de la réponse.

## Syntaxe

Ces signatures synthétiques présentent les formes d'appel. Le type `DCommon.ForcePredicate` assure que le type calculé par `ComplexMatchedValue` peut servir de prédicat pour l’entrée. Les contraintes d'inférence internes sont omises. Le motif doit être compatible avec le type de l'entrée.

### Signature curifiée

```ts
export function isMatch<
	GenericInput extends DCommon.AnyValue,
	const GenericPattern extends Pattern<GenericInput>,
>(
	pattern: GenericPattern,
): (
	input: GenericInput,
) => input is DCommon.ForcePredicate<
	GenericInput,
	ComplexMatchedValue<
		GenericInput,
		PatternValue<GenericPattern>,
	>,
>;
```

### Signature directe

```ts
export function isMatch<
	GenericInput extends DCommon.AnyValue,
	const GenericPattern extends Pattern<GenericInput>,
>(
	input: GenericInput,
	pattern: GenericPattern,
): input is DCommon.ForcePredicate<
	GenericInput,
	ComplexMatchedValue<
		GenericInput,
		PatternValue<GenericPattern>,
	>,
>;
```

## Paramètres

- `input` : valeur à examiner. La forme curifiée la reçoit lors de l'appel du prédicat retourné.
- `pattern` : motif compatible avec l'entrée, composé notamment de littéraux, d'objets partiels, de tableaux, de prédicats ou de motifs produits par `union`.

## Valeur de retour

La forme directe retourne `true` si la valeur correspond au motif et `false` sinon. La forme curifiée retourne un prédicat qui effectue cette même vérification sur sa future entrée.

Dans la branche positive, TypeScript affine la valeur selon le motif et les informations disponibles sur l'entrée. Il peut aussi réduire la branche négative lorsque le complément est représentable, comme dans l'exemple. Un prédicat qui retourne seulement `boolean` effectue un test au runtime, mais ne fournit pas à lui seul un type plus précis.

## Correspondance des motifs

Un littéral est comparé par égalité stricte. Un objet vérifie récursivement les propriétés indiquées, sans interdire les propriétés supplémentaires. Un tableau décrit un préfixe et accepte des éléments supplémentaires. Un prédicat reçoit la valeur à son emplacement dans le motif et décide si elle correspond.

Ce test exploite le type connu de l'entrée et les vérifications exprimées par le motif. Il ne valide pas les propriétés absentes du motif. Pour valider un contrat complet de données externes, utiliser une structure de données adaptée.

## Exemples complémentaires

### Filtrer une collection avec un prédicat curifié

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/isMatch/filter.ts-->
```

<details>
<summary>Voir isMatch/event.ts</summary>

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/isMatch/event.ts-->
```

</details>

Le filtre conserve les événements qui possèdent un paiement avec un montant numérique. Le tableau obtenu contient la variante de paiement, avec son identifiant et sa devise.

## Voir aussi

- [DPattern.match](/fr/v1/api/lang/pattern/match) : associer directement des motifs à des traitements.
- [DPattern.union](/fr/v1/api/lang/pattern/union) : accepter plusieurs motifs dans un même test.
- [DPattern.when](/fr/v1/api/lang/pattern/when) : utiliser un prédicat dans une branche de traitement.
