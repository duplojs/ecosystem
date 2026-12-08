---
title: "DPattern.exhaustive | terminer un traitement exhaustif"
description: "Vérifier la couverture de tous les cas et extraire le résultat avec DPattern.exhaustive."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "union"
  link: "/fr/v1/api/lang/pattern/union"
next:
  text: "otherwise"
  link: "/fr/v1/api/lang/pattern/otherwise"
---

# exhaustive

`DPattern.exhaustive` termine un traitement dont toutes les possibilités sont couvertes. TypeScript refuse son utilisation si une valeur non traitée peut encore lui parvenir.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/exhaustive/index.ts-->
```

L'union `Status` contient trois possibilités. Chaque `match` sélectionne un statut et retire ce cas des valeurs encore à traiter. Les branches déjà exécutées sont conservées dans des `PatternResult` et transmises sans être exécutées à nouveau. Après la troisième branche, il ne reste plus de statut non traité. `exhaustive` extrait la valeur de la branche sélectionnée et `label` contient le résultat, sans enveloppe.

## Syntaxe

```ts
export function exhaustive<
	const GenericValue extends unknown,
	GenericResult extends PatternResult<GenericValue>,
>(
	result: GenericResult,
): DKind.GetValue<typeof patternResultKind, GenericResult>;
```

## Paramètres

- `result` : résultat d'un traitement dont toutes les possibilités sont des `PatternResult`.

## Valeur de retour

Retourne la valeur contenue dans le `PatternResult`. Son type réunit les types des résultats possibles des branches.

La garantie d'exhaustivité est statique et dépend du type de l'entrée et des discriminations reconnues par TypeScript. Par exemple, un prédicat qui retourne seulement `boolean` ne permet pas nécessairement d'éliminer un cas du type restant. Cette vérification ne valide pas au runtime une donnée qui ne respecte pas son type déclaré.

## Exemples complémentaires

### Détecter un cas non traité

```ts twoslash
<!--@include: @/examples/v1/api/lang/pattern/exhaustive/incomplete.ts-->
```

La branche `failed` manque. Le type de `partial` contient donc encore cette valeur en plus des résultats déjà traités, et `exhaustive` la refuse. Ajouter une nouvelle possibilité à `Status` produit de la même façon une erreur tant qu'une branche ne la prend pas en charge.

## Voir aussi

- [DPattern.match](/fr/v1/api/lang/pattern/match) : sélectionner et traiter chaque possibilité.
- [DPattern.otherwise](/fr/v1/api/lang/pattern/otherwise) : prendre en charge les cas restants par un traitement commun.
