---
title: "DCommon.simpleClone | référence API Common"
description: "DCommon.simpleClone copie récursivement les objets simples et les tableaux ordinaires."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "shameOnYou"
  link: "/fr/v1/api/lang/common/shameOnYou"
next:
  text: "clone"
  link: "/fr/v1/api/lang/common/clone"
---

# simpleClone

`DCommon.simpleClone` copie récursivement les objets simples et les tableaux ordinaires. Les autres instances restent partagées avec la valeur d’origine.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/simpleClone.ts-->
```

## Syntaxe

```ts
export function simpleClone<
	GenericInput extends unknown = unknown,
>(
	input: GenericInput,
): GenericInput;
```

## Paramètres

- `input` : valeur à copier.

## Valeur de retour

Retourne une valeur du même type que `input`.

## Points d’attention

Les propriétés énumérables à clé chaîne et les symboles propres énumérables des objets simples sont copiés. Les accesseurs propres sont conservés sans être exécutés pendant la copie. Les propriétés non énumérables ne sont pas copiées. Les objets sans prototype sont reconstruits comme des objets ordinaires. Les fonctions, instances de classe et sous-classes de tableau conservent leur référence. Un objet ou tableau copié accessible par plusieurs chemins est copié séparément à chaque passage. Les références circulaires ne sont pas prises en charge.

## Voir aussi

- [DCommon.clone](/fr/v1/api/lang/common/clone) : copier les propriétés des objets dans des objets ordinaires.
