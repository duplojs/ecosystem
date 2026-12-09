---
title: "Fact | représenter un changement métier"
description: "Définir et appliquer un changement métier à une entité avec DModeling.createFact."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Flag"
  link: "/fr/v1/api/lang/modeling/flag"
next:
  text: "Modeling"
  link: "/fr/v1/api/lang/modeling/"
---

# Fact

Une `Fact` représente un changement métier d’une entité, comme la vente d’une place de spectacle. Elle décrit l’opération et associe à l’entité obtenue le nom du fait ainsi que les données du changement.

## Exemple

`SellSeatFact` représente la vente d’une place. Elle exige une place disponible et un client. Elle construit l’état vendu avec l’identifiant du client, met à jour la place et lui associe le Flag `Sold`. Enfin, `applyFact` ajoute le fait `SeatSold` et sa payload à la place retournée.

```ts twoslash
// @filename: examples/v1/api/lang/modeling/fact/definition.ts
// ---cut---
<!--@include: @/examples/v1/api/lang/modeling/fact/sellSeatFact.ts-->
```

La déclaration indique le nom du fait, le type de sa payload et l’entité concernée. La fonction fournie à `createFact` définit l’opération. Le type `SellSeatFact`, extrait juste après le handler, représente la Fact portée par la place vendue.

Les entités et la fonction `refineState` utilisées dans les exemples sont définies ici :

<details>
<summary>Voir fact/client.ts</summary>

```ts twoslash
// @filename: examples/v1/api/lang/modeling/fact/clientExample.ts
// ---cut---
<!--@include: @/examples/v1/api/lang/modeling/fact/client.ts-->
```

</details>

<details>
<summary>Voir fact/seat.ts</summary>

```ts twoslash
// @filename: examples/v1/api/lang/modeling/fact/seatExample.ts
// ---cut---
<!--@include: @/examples/v1/api/lang/modeling/fact/seat.ts-->
```

</details>

## Utiliser une Fact

Après la lecture d’une place, `Seat.refineState` examine son état et retourne le Flag correspondant. Dans la branche disponible, la place et le client satisfont le contrat de `SellSeatFact.run`. L’appel retourne un `Right` nommé `fact-result-SeatSold` qui contient la place vendue et le fait appliqué.

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/fact/index.ts-->
```

La place vendue porte `SoldFlag` et ne porte plus `AvailableFlag`. TypeScript refuse donc une seconde vente. Une fonction métier ou un agrégat peut appeler `run`, puis utiliser la place retournée pour la suite de l’opération.

## Fonctionnement

`createFact` reçoit le nom du fait, le type de sa payload et la structure de l’entité concernée. L’appel enchaîné fournit la fonction métier et produit un **handler**. Sa méthode `run` permet ensuite d’exécuter cette fonction.

La fonction métier reçoit `applyFact` et définit les paramètres nécessaires au changement. Elle peut exiger une entité, des données métier ou des [Flags](/fr/v1/api/lang/modeling/flag) qui établissent ses préconditions.

Quand le changement est prêt, elle appelle `applyFact` avec l’entité résultante et la payload du fait. Le développeur choisit le contenu de cette payload. Dans l’exemple, elle contient l’état vendu et l’identifiant de son propriétaire.

`applyFact` retourne un `Right` contenant la nouvelle valeur enrichie de la Fact. L’opération peut aussi retourner un `Left` si elle doit exprimer un refus métier prévisible. Les validations et les règles qui autorisent le changement restent à sa charge.

## Définir une Fact

```ts
export function createFact<
	GenericName extends Capitalize<string>,
	GenericPayload extends object,
	GenericEntityStructure extends EntityStructure,
>(
	name: GenericName,
): <
	GenericRun extends FactRun<GenericName>,
>(
	createRun: (
		params: CreateFactConstructorParams<
			GenericName,
			DDataStructure.StructureValue<GenericEntityStructure>,
			GenericPayload
		>,
	) => GenericRun,
) => FactHandler<
	GenericName,
	DDataStructure.StructureValue<GenericEntityStructure>,
	GenericPayload,
	GenericRun
>;
```

- `GenericName` : nom littéral du fait, commençant par une majuscule.
- `GenericPayload` : type objet des données associées au fait.
- `GenericEntityStructure` : type de la structure de l'entité cible, obtenu avec `typeof`.
- `name` : nom du fait, correspondant à `GenericName`.
- `createRun` : fonction qui reçoit `{ applyFact }` et retourne l'opération métier exposée par `run`.

Le premier appel retourne une fonction qui attend `createRun`. Le second retourne un handler dont le type conserve la signature de l’opération fournie. Dans l’exemple, les deux appels sont enchaînés.

La fonction `run` peut retourner un `Left` ou un `Right` dont l'information est `fact-result-<nom>`. `applyFact` produit ce `Right`. La fabrique n'exécute pas de validation des paramètres, de la payload ou des préconditions métier.

## Récupérer le type

```ts
type SellSeatFact = DModeling.GetFact<typeof SellSeatFact>;
```

`GetFact` extrait le type de la Fact depuis son handler. L’intersection `Seat.Entity & SellSeatFact` décrit une place qui porte le fait de vente.

À partir du type de la Fact, `DModeling.GetFactName<SellSeatFact>` et `DModeling.GetFactPayload<SellSeatFact>` récupèrent respectivement son nom et le type de sa payload.

## Appliquer une Fact

`applyFact` est fourni à l'implémentation lors de la création du handler. Ce n'est pas une méthode du handler. Les signatures suivantes sont synthétiques. `GenericName`, `GenericEntity` et `GenericPayload` représentent les types définis pour la Fact. `RemoveFact` désigne ici le retrait du type de la Fact précédente, ce n'est pas un type public.

```ts
declare function applyFact<
	GenericInputEntity extends GenericEntity,
	GenericInputPayload extends GenericPayload,
>(
	entity: GenericInputEntity,
	payload: GenericInputPayload,
): DEither.Right<
	`fact-result-${GenericName}`,
	RemoveFact<GenericInputEntity> & Fact<GenericName, GenericInputPayload>
>;

declare function applyFact<
	GenericInputEntity extends GenericEntity,
	GenericInputPayload extends GenericPayload,
>(
	payload: GenericInputPayload,
): (
	entity: GenericInputEntity,
) => DEither.Right<
	`fact-result-${GenericName}`,
	RemoveFact<GenericInputEntity> & Fact<GenericName, GenericInputPayload>
>;
```

- `entity` : entité produite par l'opération, transmise directement ou à la fonction retournée.
- `payload` : données qui décrivent le fait, conformes au type déclaré.

`applyFact` retourne un `Right` contenant une nouvelle valeur d'entité avec la Fact. La forme curifiée permet notamment de l'utiliser dans un `DCommon.pipe`. Les propriétés métier et les Flags de l'entité transmise sont conservés. Une Fact déjà présente est remplacée par la nouvelle.

Dans l’exemple, `Entity.update` construit la place avec son nouvel état. `SoldFlag.append` lui associe le Flag correspondant, puis `applyFact` associe la payload du fait. L’appel à `applyFact` ne réalise pas lui-même la vente.

## Méthodes et propriétés

Les signatures suivantes représentent les méthodes du handler sous forme de fonctions déclarées. `GenericName`, `GenericEntity`, `GenericPayload` et `GenericRun` désignent les types associés à ce handler.

### name

```ts
declare const name: GenericName;
```

`name` est le nom du fait fourni à `createFact`. Il est accessible en lecture seule et conserve son type littéral.

### run

```ts
declare const run: GenericRun;
```

`run` est la fonction métier retournée par `createRun`. Ses paramètres et ses résultats sont inférés à partir de cette fonction. Dans l’exemple, `SellSeatFact.run` attend une place disponible et un client.

### has

```ts
declare function has<
	GenericInputEntity extends GenericEntity,
>(
	entity: GenericInputEntity,
): entity is Extract<
	GenericInputEntity,
	Fact<GenericName>
>;
```

`has` vérifie si l'entité porte une Fact du nom du handler. Son prédicat sélectionne les membres de l'union d'entrée déjà typés avec cette Fact. Pour obtenir une discrimination, l'union doit contenir une branche portant le fait recherché.

### getPayload

```ts
declare function getPayload<
	GenericInputEntity extends Fact<GenericName, GenericPayload>,
>(
	entity: GenericInputEntity,
): DKind.GetValue<
	typeof factKind,
	GenericInputEntity
>["payload"];
```

`getPayload` retourne la payload portée par l'entité. Son paramètre doit déjà porter la Fact correspondante dans son type, par exemple après une vérification avec `has` :

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/fact/inspect.ts-->
```

Dans cette branche, TypeScript reconnaît le fait `SeatSold` et permet de lire l’identifiant du propriétaire dans sa payload. `getPayload` lit la payload présente sur la valeur. Il ne vérifie pas lui-même le nom du fait à l'exécution.

## Voir aussi

- [Entity](/fr/v1/api/lang/modeling/entity) : définir et mettre à jour l’entité concernée.
- [Flag](/fr/v1/api/lang/modeling/flag) : exprimer un état exigé ou établi par une opération.
- [Either](/fr/v1/api/lang/either/) : exploiter les succès et les refus d’une opération.
