---
title: "Reader - Référence API Invocation"
description: "Un Reader décrit les dépendances nécessaires pour construire une valeur et la manière de la construire."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Port"
  link: "/fr/v1/api/lang/invocation/port"
next:
  text: "Evidence"
  link: "/fr/v1/api/lang/invocation/evidence"
---

# Reader

Un Reader décrit les dépendances nécessaires pour construire une valeur et la manière de la construire. Cette valeur est souvent une fonction, par exemple un use case, mais peut être de tout autre type. Les dépendances sont fournies à la construction. Les paramètres métier sont passés plus tard, à chaque appel du traitement construit.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/reader/index.ts-->
```

`FindBookTitleUseCase` déclare le Port dont il a besoin. La callback reçoit `bookRepository`, puis retourne une fonction attendant l'identifiant du livre. Elle décrit donc comment construire le traitement sans choisir comment les livres sont recherchés.

Le Port utilisé par les exemples est déclaré ainsi :

<details>
<summary>Voir reader/business.ts</summary>

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/reader/business.ts-->
```

</details>

## Fournir la dépendance et construire le traitement

L'infrastructure fournit à `run` l'implémentation `bookRepository` sous la clé `bookRepository` attendue par le Reader. L'appel retourne `findBookTitle`, la fonction utilisable. L'identifiant `"42"` est un paramètre métier passé à cette fonction, pas à `run`.

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/reader/run.ts-->
```

La même implémentation est réutilisée dans les exemples suivants. Elle est définie dans l'infrastructure :

<details>
<summary>Voir reader/infrastructure.ts</summary>

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/reader/infrastructure.ts-->
```

</details>

## Dépendre d'un autre Reader

Un Reader peut aussi déclarer un autre Reader. Ici, `DescribeBookUseCase` utilise le traitement construit par `FindBookTitleUseCase` pour préparer une description.

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/reader/composition.ts-->
```

Pour construire `DescribeBookUseCase`, il faut fournir le Port `BookRepositoryPort` dont dépend indirectement `FindBookTitleUseCase`. Le Reader dépendant est alors construit automatiquement. Les deux déclarations utilisées pour la résolution sont disponibles ici :

<details>
<summary>Voir reader/useCases.ts</summary>

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/reader/useCases.ts-->
```

</details>

## Déclarer un Reader

```ts
export function createReader<
	const GenericDependencies extends DInvocation.ReaderDependencies,
	GenericOutput extends unknown,
>(
	dependencies: GenericDependencies,
	read: (
		dependenciesValue: DInvocation.ReaderDependenciesValue<GenericDependencies>,
	) => GenericOutput,
): DInvocation.Reader<GenericDependencies, GenericOutput>;
```

- `dependencies` : objet associant des noms à des handlers de Port ou à d'autres Readers.
- `read` : fonction qui reçoit les valeurs correspondant aux dépendances directes et retourne la valeur à construire. Elle est appelée lors de la résolution, pas lors de la déclaration.

Dans `read`, une clé de Port perd son suffixe final exact `Port` et sa première lettre devient minuscule. `BookRepositoryPort` devient `bookRepository`. Pour un Reader, seule la première lettre devient minuscule : `FindBookTitleUseCase` devient `findBookTitleUseCase`. Le contexte expose le contrat du Port ou le résultat du Reader dépendant.

## Construire et composer

### `dependencies` et `run`

`reader.dependencies` contient l'objet de dépendances déclaré. `reader.run(ports)` construit et retourne la valeur produite par `read`. Le type de `ports` est calculé à partir de tous les Ports directs et indirects. Chaque entrée doit porter l'Evidence fournie par `createImplementation` et utiliser le nom d'injection du Port.

Les Readers dépendants sont résolus récursivement avec les mêmes Ports. `run` accepte aussi, pour chaque Reader directement déclaré, une valeur déjà construite sous son nom d'injection. Elle remplace la résolution automatique si elle est présente et évaluée comme vraie. Les Ports indirects restent néanmoins requis par le type de `run`, même lorsque cette valeur est fournie.

### `resolveReaders`

```ts
export function resolveReaders<
	GenericReaders extends Record<string, DInvocation.Reader>,
>(
	readers: GenericReaders,
	ports: /* ensemble des Ports directs et indirects requis */,
): DInvocation.ReaderDependenciesValue<GenericReaders>;
```

Cette signature synthétique remplace le calcul du type de `ports`. TypeScript exige l'ensemble des implémentations de Ports nécessaires à tous les Readers. La fonction retourne un objet de leurs résultats, dont les clés commencent par une minuscule. Chaque Reader est résolu séparément, sans garantie de partage ou de mémorisation de ses dépendances.

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/reader/resolve.ts-->
```

Le premier appel construit les deux traitements à partir du même Port. Le second fournit explicitement `findBookTitleUseCase` à `DescribeBookUseCase` tout en conservant le Port requis dans `run`.

## Types associés

`Reader<Dependencies, Output>` décrit le Reader et son résultat. `ReaderDependencies` représente un objet de Ports et de Readers. `ReaderDependenciesValue<Dependencies>` calcule les noms et types disponibles dans `read`. `GetAllPorts<Dependencies>` retrouve les entrées de Ports directes et indirectes, sous forme d'union de couples nom et implémentation.

## Voir aussi

- [Port](/fr/v1/api/lang/invocation/port) : déclarer et implémenter une capacité injectée.
- [Evidence](/fr/v1/api/lang/invocation/evidence) : comprendre la marque exigée pour les implémentations.
