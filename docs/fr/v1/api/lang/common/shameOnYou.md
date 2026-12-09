---
title: "DCommon.shameOnYou | référence API Common"
description: "DCommon.shameOnYou présente une valeur sous un type contraint sans démontrer que ses contraintes sont satisfaites. Il permet de franchir explicitement une limite du typage lorsqu'une garantie a été établie par un mécanisme externe que TypeScript ne sait pas représenter."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "removeConstraint"
  link: "/fr/v1/api/lang/common/removeConstraint"
next:
  text: "simpleClone"
  link: "/fr/v1/api/lang/common/simpleClone"
---

# shameOnYou

`DCommon.shameOnYou` présente une valeur sous un type contraint sans démontrer que ses contraintes sont satisfaites. Il permet de franchir explicitement une limite du typage lorsqu'une garantie a été établie par un mécanisme externe que TypeScript ne sait pas représenter.

Cette fonction contourne la preuve, pas l'obligation de s'assurer que la propriété est vraie. Réservez-la à une frontière où cette garantie est réellement maîtrisée et documentée. Pour une donnée incertaine, validez-la plutôt à l'exécution.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/shameOnYou.ts-->
```

## Syntaxe

```ts
export function shameOnYou<
	GenericOutput extends unknown,
>(
	value: NoInfer<RemoveConstraint<GenericOutput>>,
): GenericOutput;
```

## Paramètres

- `value` : valeur compatible avec la forme de `GenericOutput` une fois ses contraintes retirées. La cible provient du contexte ou du paramètre de type explicite.

## Valeur de retour

Retourne la même valeur sous le type `GenericOutput`, sans validation ni transformation. Les contraintes que TypeScript voit ensuite peuvent être fausses à l'exécution. Contrairement à `cast` et `infer`, la fonction ne calcule pas la compatibilité des contraintes. Une opération acceptée grâce à ce contournement peut donc échouer ou produire un résultat incorrect si la garantie supposée est fausse.

## Voir aussi

- [DCommon.cast](/fr/v1/api/lang/common/cast) : faire vérifier une compatibilité statique.
- [DataStructure](/fr/v1/api/lang/dataStructure/) : valider une donnée avant de lui attribuer des garanties.
