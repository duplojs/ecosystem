---
title: "Port - Référence API Invocation"
description: "Un Port représente une capacité attendue sans imposer sa technologie."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Invocation"
  link: "/fr/v1/api/lang/invocation/"
next:
  text: "Reader"
  link: "/fr/v1/api/lang/invocation/reader"
---

# Port

Un Port représente une capacité attendue, par exemple rechercher un livre, sans imposer sa technologie. La couche métier peut déclarer ce besoin et l'utiliser sans importer la base de données ou le service qui y répond. Une autre couche fournit une implémentation conforme.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/port.ts-->
```

L'interface `BookRepositoryPort` décrit la capacité attendue. La constante `BookRepositoryPort` est le handler qui représente ce contrat comme valeur. La déclaration ne dépend d'aucune implémentation technique.

## Fournir une implémentation

L'infrastructure fournit une valeur dont les méthodes respectent le contrat. Ici, une recherche en mémoire illustre ce raccordement. Une application peut à la place interroger un stockage ou un service extérieur.

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/port/implementation.ts-->
```

<details>
<summary>Voir port/bookRepositoryPort.ts</summary>

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/port/bookRepositoryPort.ts-->
```

</details>

## Utiliser le Port comme dépendance

Un use case peut déclarer `BookRepositoryPort` dans un Reader. Sa fonction de construction reçoit l'implémentation sous le nom `bookRepository`, puis retourne le traitement métier. L'infrastructure construit ce traitement en fournissant `bookRepository` à `run`.

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/port/useCase.ts-->
```

`findBookTitle` est ensuite appelable avec un identifiant. Le use case dépend de la capacité déclarée, sans importer son implémentation.

## Définir un Port

```ts
export function createPort<
	GenericPort extends unknown,
>(): DInvocation.PortHandler<GenericPort>;
```

`GenericPort` est le type du contrat. Il peut décrire un objet, une fonction ou une autre valeur. L'appel retourne un handler, sans créer d'implémentation.

### `createImplementation`

Pour le handler `BookRepositoryPort` de l’exemple, la méthode se présente ainsi :

```ts
declare function createImplementation(
	implementation: BookRepositoryPort,
): BookRepositoryPort & DInvocation.Evidence<"implemented-from-port">;
```

- `implementation` : objet compatible avec l’interface `BookRepositoryPort`, ici avec une méthode `findTitle`.

La méthode retourne cette même valeur avec une Evidence de provenance dans son type. Elle ne modifie ni ne valide l'implémentation à l'exécution. Il appartient au développeur de respecter les garanties métier du contrat. Le type du résultat peut être retrouvé avec `ReturnType<typeof BookRepositoryPort.createImplementation>`.

Une autre implémentation compatible peut être fournie au même Reader, par exemple une recherche en mémoire pour un test ou un adaptateur de persistance. Le traitement dépend du contrat plutôt que de ce choix technique.

## Voir aussi

- [Reader](/fr/v1/api/lang/invocation/reader) : déclarer et fournir les dépendances d'un traitement.
- [Evidence](/fr/v1/api/lang/invocation/evidence) : comprendre la garantie associée à l'implémentation.
