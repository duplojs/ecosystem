---
title: "SignedFunction - Référence API Invocation"
description: "Une SignedFunction ajoute une identité à une fonction pour permettre à un contrat d’exiger une action particulière."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Evidence"
  link: "/fr/v1/api/lang/invocation/evidence"
next:
  text: "withAdditionalResult"
  link: "/fr/v1/api/lang/invocation/withAdditionalResult"
---

# SignedFunction

Deux fonctions peuvent accepter les mêmes paramètres et retourner le même type tout en représentant des actions différentes. Une SignedFunction ajoute une identité à une fonction pour qu'un contrat puisse exiger une action particulière.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/signedFunction.ts-->
```

`notify` et `archive` ont des signatures TypeScript compatibles. Pourtant `subscribe` exige l'identité `notify` et refuse `archive`. Une fonction ordinaire sans signature est également insuffisante.

## Créer et utiliser une fonction signée

```ts
export function signedFunction<
	GenericName extends string,
	GenericFunction extends DCommon.AnyFunction,
>(
	name: NoInfer<GenericName>,
	theFunction: NoInfer<GenericFunction>,
): DInvocation.SignedFunction<GenericName, GenericFunction>;
```

- `name` : nom de l'action, identique au nom du contrat attendu.
- `theFunction` : fonction qui réalise cette action.

Le contexte peut fournir les types génériques, par exemple lors de l'implémentation d'un contrat. Sinon, indiquez-les explicitement comme dans l'exemple. La fonction retournée reste appelable avec les paramètres et le résultat du contrat. `signedFunction` lui associe son identité au runtime, mais ne vérifie pas que son comportement réalise effectivement l'action annoncée.

`SignedFunction<Name, Function>` combine la signature de la fonction et `Signature<Name>`. Le type d'une fonction signée existante se récupère avec `typeof notify`. `Signature<Name>` permet de décrire la marque indépendamment de la signature d'appel.

## Voir aussi

- [Port](/fr/v1/api/lang/invocation/port) : déclarer un contrat qui peut exiger une fonction signée.
- [Evidence](/fr/v1/api/lang/invocation/evidence) : exprimer une garantie portant sur une valeur.
