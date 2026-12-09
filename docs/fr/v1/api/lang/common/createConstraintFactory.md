---
title: "DCommon.createConstraintFactory | référence API Common"
description: "DCommon.createConstraintFactory crée une fonction de déclaration pour un type cible fixé. Chaque appel vérifie statiquement que son entrée prouve les contraintes de cette cible, puis conserve dans le résultat le type de l'entrée et le type cible."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "infer"
  link: "/fr/v1/api/lang/common/infer"
next:
  text: "removeConstraint"
  link: "/fr/v1/api/lang/common/removeConstraint"
---

# createConstraintFactory

`DCommon.createConstraintFactory` crée une fonction de déclaration pour un type cible fixé. Chaque appel vérifie statiquement que son entrée prouve les contraintes de cette cible, puis conserve dans le résultat le type de l'entrée et le type cible.

Une contrainte de typage décrit une propriété dans TypeScript. Elle est représentée par une marque, généralement jointe à un type de valeur par une intersection comme `string & DString.MinCharacters<3>`. Cette marque repose sur une propriété de type associée à un symbole et à un enregistrement de noms et de paramètres de contraintes. Par exemple, `DCommon.Constraint<"adult">` définit une marque personnalisée. Elle n'ajoute rien à la valeur JavaScript et ne constitue pas elle-même une validation. Une preuve peut provenir d'un littéral reconnu, d'une contrainte compatible déjà établie ou d'une validation préalable.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/createConstraintFactory/index.ts-->
```

## Syntaxe

```ts
export function createConstraintFactory<
	GenericExpectedValue extends unknown,
>(): <const GenericInput extends RemoveConstraint<GenericExpectedValue>>(
	input: ConstraintInput<GenericInput, GenericExpectedValue>,
) => GenericInput & GenericExpectedValue;
```

`ConstraintInput` applique les règles de compatibilité de `cast`. `RemoveConstraint` décrit la forme de base attendue avant l'ajout des contraintes.

## Paramètres

- `GenericExpectedValue` : type cible, y compris les contraintes que chaque entrée doit prouver.

## Valeur de retour

Retourne une fonction qui reçoit une entrée compatible et retourne cette même valeur avec l'intersection de son type d'entrée et du type cible. La création comme l'appel ne valident et ne modifient aucune donnée à l'exécution. Une entrée incompatible ou insuffisamment précise est refusée par TypeScript.

La fabrique accepte aussi une preuve existante plus restrictive. Une contrainte personnalisée ne peut pas être déduite d'un littéral arbitraire sans règle de compatibilité adaptée. Un prédicat ou une DataStructure peut établir une garantie par une vérification réelle.

## Exemples complémentaires

### Réutiliser une preuve plus restrictive

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/createConstraintFactory/proof.ts-->
```

La fonction reçoit une valeur déjà contrainte. Elle conserve sa borne minimale de 4 et ajoute le contrat cible avec ses deux bornes.

## Voir aussi

- [DCommon.cast](/fr/v1/api/lang/common/cast) : calculer une compatibilité pour une cible contextuelle.
- [DCommon.removeConstraint](/fr/v1/api/lang/common/removeConstraint) : retirer les marques de contrainte du type.
- [DataStructure](/fr/v1/api/lang/dataStructure/) : vérifier les données à l’exécution.
