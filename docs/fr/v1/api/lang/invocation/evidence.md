---
title: "Evidence - Référence API Invocation"
description: "Une Evidence exprime dans le type d’une valeur une garantie liée à sa provenance."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Reader"
  link: "/fr/v1/api/lang/invocation/reader"
next:
  text: "SignedFunction"
  link: "/fr/v1/api/lang/invocation/signedFunction"
---

# Evidence

Une Evidence exprime dans le type d'une valeur une garantie liée à sa provenance. Une opération peut exiger cette garantie pour accepter la valeur produite par une autre opération, même si une valeur ordinaire possède la même structure.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/evidence/index.ts-->
```

Le contrat de `findAvailableBook` annonce un livre portant l'Evidence `available`. `reserveBook` retrouve et exige cette valeur avec `GetEvidenceResult`. Le livre ordinaire possède les mêmes propriétés, mais TypeScript refuse son passage. Le résultat de la première opération satisfait le contrat de la seconde.

L'implémentation de `findAvailableBook` doit établir la disponibilité avant de retourner cette Evidence. La garantie est une marque de type, sans validation ni historique à l'exécution. Son exactitude dépend de l'opération qui l'ajoute.

## Associer et exiger une Evidence

```ts
export function appendEvidence<
	GenericInput extends unknown,
	GenericEvidenceName extends string,
>(
	input: GenericInput,
	evidenceName: GenericEvidenceName,
): GenericInput & DInvocation.Evidence<GenericEvidenceName>;

export function appendEvidence<
	GenericInput extends unknown,
	GenericEvidenceName extends string,
>(
	evidenceName: GenericEvidenceName,
): (input: GenericInput) => GenericInput & DInvocation.Evidence<GenericEvidenceName>;
```

- `input` : valeur dont la provenance a été établie par le code appelant.
- `evidenceName` : nom de la garantie ajoutée au type.

La fonction retourne la valeur inchangée. Sa forme curifiée convient à un `pipe`. Pour exiger directement une garantie, utilisez une intersection comme `Book & DInvocation.Evidence<"available">`. Une Evidence décrit une provenance attendue, tandis qu'un NewType donne une identité métier à une valeur.

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/evidence/append.ts-->
```

Ici, la disponibilité est vérifiée avant l'association. `appendEvidence` ne fait pas cette vérification lui-même.

## Produire un résultat portant une Evidence

```ts
export function evidenceResult<
	GenericInformation extends string,
	GenericValue extends unknown,
>(
	information: GenericInformation,
	value: GenericValue,
): DInvocation.EvidenceResult<GenericInformation, GenericValue>;

export function evidenceResult<
	GenericInformation extends string,
	GenericValue extends unknown,
>(
	information: GenericInformation,
): (value: GenericValue) => DInvocation.EvidenceResult<GenericInformation, GenericValue>;
```

`information` nomme à la fois le résultat et l'Evidence. `value` est la valeur associée. La fonction retourne un `Right` dont la valeur porte cette Evidence. Elle ne vérifie pas la garantie. La forme à un argument retourne une fonction attendant la valeur.

```ts twoslash
<!--@include: @/examples/v1/api/lang/invocation/evidence/result.ts-->
```

La sélection conserve l'issue `available` comme `Right` et transforme l'autre en `Left`. Après extraction et vérification, la valeur disponible satisfait le contrat de `reserveBook`.

## Retrouver les valeurs prouvées

- `FindEvidence<Value>` recherche les valeurs portant une Evidence dans un type. Il traverse les promesses, les valeurs des `Left` et `Right`, ainsi que les valeurs produites ou retournées par les génératrices synchrones et asynchrones. Il retourne `never` si aucune Evidence n'est trouvée.
- `GetEvidenceResult<Function, Name>` sélectionne les valeurs portant l'Evidence nommée dans le retour de la fonction.
- `GetEvidenceParameters<Function, Name>` effectue la même recherche parmi les paramètres de la fonction.

Ces opérations agissent uniquement sur les types. Le nom demandé doit être présent parmi les Evidences trouvées. Elles extraient les valeurs portant la marque, pas le conteneur `Either` ou la promesse qui les contient.

## Voir aussi

- [Either](/fr/v1/api/lang/either/) : sélectionner une issue et extraire sa valeur.
- [Port](/fr/v1/api/lang/invocation/port) : associer une Evidence à une implémentation.
