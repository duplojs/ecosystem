---
title: "DPattern.union - Référence API Pattern"
description: "Réunir plusieurs motifs alternatifs avec DPattern.union."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isMatch"
  link: "/fr/v1/api/lang/pattern/isMatch"
next:
  text: "exhaustive"
  link: "/fr/v1/api/lang/pattern/exhaustive"
---

# union

`DPattern.union` construit un motif qui correspond lorsqu'au moins l'un des motifs fournis correspond. Il permet de partager une branche entre plusieurs possibilités, tout en conservant les types des valeurs sélectionnées.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/union/index.ts-->
```

<details>
<summary>Voir union/notification.ts</summary>

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/union/notification.ts-->
```

</details>

La première branche accepte les notifications par email ou SMS et prépare leur message de la même façon. Son paramètre conserve l'union des deux formes. La notification destinée au journal reste disponible dans `otherwise`, qui accède à sa catégorie.

Avec deux branches indépendantes, chacune pourrait appliquer un traitement différent. `union` exprime ici que les deux motifs alimentent le même traitement.

## Syntaxe

Cette signature synthétique montre le contrat utilisateur. Le motif retourné conserve les types des alternatives pour calculer la discrimination. Les contraintes d'inférence internes sont omises et chaque motif doit être compatible avec l'entrée examinée.

```ts
export function union<
	GenericInput extends unknown,
	const GenericPatterns extends readonly [
		Pattern<GenericInput>,
		...Pattern<GenericInput>[],
	],
>(
	...patterns: GenericPatterns,
): ToolPattern<GenericInput, GenericPatterns[number]>;
```

## Paramètres

- `patterns` : un ou plusieurs motifs alternatifs. Ils peuvent notamment être des littéraux, des objets partiels, des tableaux, des prédicats ou d'autres motifs construits par `union`.

## Valeur de retour

Retourne un motif utilisable dans `match`, `isMatch` ou à l'intérieur d'un autre motif. Lors de la vérification, les alternatives sont essayées dans l'ordre et la première correspondance suffit. Si aucune ne correspond, le motif ne correspond pas.

La branche sélectionnée reçoit les valeurs compatibles avec les alternatives. Les cas qui ne sont pas couverts restent disponibles pour les branches suivantes lorsque TypeScript peut les déterminer. Un prédicat qui retourne seulement `boolean` peut correspondre à l'exécution sans permettre une discrimination aussi précise qu'un prédicat de type.

## Exemples complémentaires

### Combiner des valeurs dans un motif imbriqué

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/union/nested.ts-->
```

<details>
<summary>Voir union/order.ts</summary>

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/union/order.ts-->
```

</details>

Le motif extérieur vérifie `shipping.status`. L'union accepte les deux états qui possèdent un numéro de suivi. Le repli reçoit l'état annulé et peut lire sa raison. L'union peut ainsi porter sur une propriété imbriquée plutôt que sur l'objet entier.

## Voir aussi

- [DPattern.match](/fr/v1/api/lang/pattern/match) : associer le motif combiné à une branche.
- [DPattern.isMatch](/fr/v1/api/lang/pattern/isMatch) : vérifier le motif combiné dans un test autonome.
