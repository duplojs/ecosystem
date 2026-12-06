---
title: "DObject.getDeepProperty | référence API Object"
description: "DObject.getDeepProperty lit une propriété à partir d’un chemin typé."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "getProperty"
  link: "/fr/v1/api/lang/object/getProperty"
next:
  text: "keys"
  link: "/fr/v1/api/lang/object/keys"
---

# getDeepProperty

`DObject.getDeepProperty` lit une valeur à partir d’un chemin de propriétés séparées par des points. TypeScript vérifie le chemin à partir du type de l’objet et déduit le type de la valeur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/getDeepProperty/index.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function getDeepProperty<
	GenericInput extends object,
	GenericObjectProjection extends ObjectProjection<GenericInput>,
	GenericPath extends keyof GenericObjectProjection,
>(
	path: GenericPath,
): (
	input: GenericInput,
) => GenericObjectProjection[GenericPath];
```

### Signature directe

```ts
export function getDeepProperty<
	GenericInput extends object,
	GenericObjectProjection extends ObjectProjection<GenericInput>,
	GenericPath extends keyof GenericObjectProjection,
>(
	input: GenericInput,
	path: GenericPath,
): GenericObjectProjection[GenericPath];
```

`ObjectProjection` calcule les chemins et leurs valeurs à partir de l’objet. Ce type interne conserve les chemins dont la valeur finale est primitive et exclut ceux qui contiennent des crochets.

## Paramètres

- `input` : objet à parcourir.
- `path` : chemin accepté par la projection du type de `input`, comme `"customer.address.city"`. Une propriété directe primitive utilise simplement son nom.

## Valeur de retour

Retourne la valeur au bout du chemin, avec le type associé à celui-ci. Les littéraux sont conservés lorsqu’ils sont présents dans le type de l’objet.

## Points d’attention

Chaque point sépare deux clés. La syntaxe ne permet pas de désigner une clé contenant un point comme un seul segment. Les chemins vers des éléments de tableaux ou de tuples, représentés avec des crochets dans la projection, ne sont pas acceptés. Les chemins aboutissant à un objet ne sont pas non plus proposés.

La vérification du chemin est statique. La fonction ne vérifie pas les données à l’exécution et n’effectue pas de chaînage optionnel. Si une valeur intermédiaire est `null` ou `undefined` au moment de la lecture, l’accès suivant échoue.

## Exemples complémentaires

### Lire une valeur dans un pipe

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/getDeepProperty/composition.ts-->
```

## Voir aussi

- [DObject.getProperty](/fr/v1/api/lang/object/getProperty) : lire une clé directe, y compris une propriété de type objet.
