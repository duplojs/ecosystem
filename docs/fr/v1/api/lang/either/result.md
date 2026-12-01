---
title: "DEither.result | créer un état contextualisé"
description: "DEither.result crée un Result pour décrire un état sans décider s’il représente une réussite ou un échec."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "left"
  link: "/fr/v1/api/lang/either/left"
next:
  text: "success"
  link: "/fr/v1/api/lang/either/success"
---

# result

Crée un `Result` pour décrire un état sans décider s’il représente une réussite ou un échec.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/result.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function result<
	GenericInformation extends string,
	const GenericValue extends unknown = undefined,
>(
	information: GenericInformation,
): (value: GenericValue) => Result<GenericInformation, GenericValue>;
```

### Signature directe

```ts
export function result<
	GenericInformation extends string,
	const GenericValue extends unknown = undefined,
>(
	information: GenericInformation,
	value: GenericValue,
): Result<GenericInformation, GenericValue>;
```

## Paramètres

- `information` : chaîne qui identifie l’état.
- `value` : valeur associée à l’état. Dans la forme curifiée, elle est fournie à la fonction retournée.

## Valeur de retour

Retourne un `Result` contenant l’information et la valeur. Un `Result` est un `Right` qui porte un marqueur supplémentaire. Les types de l’information et de la valeur sont conservés, y compris les types littéraux.

La forme curifiée retourne une fonction qui attend la valeur. Un appel avec la seule information ne crée donc pas encore de résultat.

## Voir aussi

- [DEither.right](/fr/v1/api/lang/either/right) : créer un `Right` sans marqueur `Result`.
- [DEither.hasInformation](/fr/v1/api/lang/either/hasInformation) : distinguer les états par leur information.
- [DEither.matchInformation](/fr/v1/api/lang/either/matchInformation) : traiter chaque état de manière exhaustive.
