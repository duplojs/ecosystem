---
title: "DKind.create | Créer un gestionnaire pour associer un kind et sa valeur à un objet"
description: "Créer un gestionnaire pour associer un kind et sa valeur à un objet."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Kind"
  link: "/fr/v1/api/lang/kind/"
next:
  text: "createNamespace"
  link: "/fr/v1/api/lang/kind/createNamespace"
---

# create

`DKind.create` crée un gestionnaire pour associer un kind nommé à des objets, vérifier sa présence et lire sa valeur. Le nom identifie le kind et le second paramètre de type décrit les valeurs qu'il peut porter.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/kind/create.ts-->
```

## Syntaxe

```ts
export function create<
	GenericName extends string,
	GenericKindValue extends unknown = unknown,
>(
	name: GenericName & DString.ForbiddenContain<GenericName, ForbiddenKindNameCharacter>,
): Handler<Definition<GenericName, GenericKindValue>>;
```

### Types auxiliaires

`Definition` associe un nom et un type de valeur. `Kind` représente dans les types un objet portant un kind et sa valeur :

```ts
export interface Definition<
	GenericName extends string = string,
	GenericValue extends unknown = unknown,
> {
	name: GenericName;
	value: GenericValue;
}

export interface Kind<
	GenericHandler extends Handler,
	GenericValue extends GenericHandler["definition"]["value"] = GenericHandler["definition"]["value"],
> {
	[KeySymbol]: {
		[Prop in GenericHandler["definition"]["name"]]: GenericValue;
	};
}
```

`KeySymbol` est une clé de type. À l'exécution, le gestionnaire utilise sa clé textuelle `runTimeKey`.

## Paramètres

- `name` : nom du kind, sans `@` ni `/`. Cette restriction est vérifiée par TypeScript.
- `GenericKindValue` : type des valeurs associées, `unknown` par défaut. Si ce type est précisé, le nom doit aussi être fourni comme premier argument de type.

## Valeur de retour

Retourne un `Handler` dont `runTimeKey` est la clé textuelle construite à partir du nom. `definition` expose le nom et une valeur destinée au typage, qui vaut `null` à l'exécution.

- `addTo(input, value)` retourne un nouvel objet portant le kind et sa valeur. L'objet initial n'est pas modifié, mais la copie est superficielle.
- `has(input)` teste si l'entrée est un objet non nul possédant cette clé, éventuellement héritée. Il affine les variantes déjà compatibles dans le type de l'entrée, sans valider la valeur stockée.
- `getValue(input)` lit la valeur associée sur un objet dont le type porte déjà ce kind.
- `setTo(input, value)` modifie l'objet reçu et est dépréciée. Préférez `addTo`.

La clé est construite à partir du nom, sans contrôle de collision à l'exécution. Deux gestionnaires de même nom reconnaissent donc la même clé.

## Voir aussi

- [DKind.createNamespace](/fr/v1/api/lang/kind/createNamespace) : créer des kinds regroupés dans un espace de noms.
- [DKind.has](/fr/v1/api/lang/kind/has) : vérifier la présence de tous les kinds demandés.
