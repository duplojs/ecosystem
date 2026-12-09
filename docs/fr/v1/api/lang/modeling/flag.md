---
title: "DModeling.Flag | représenter un état métier"
description: "Représenter un état métier d'une entité avec un Flag."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Entity"
  link: "/fr/v1/api/lang/modeling/entity"
next:
  text: "Fact"
  link: "/fr/v1/api/lang/modeling/fact"
---

# Flag

Un `Flag` décrit un état métier d'une entité. Cet état peut être établi après une validation ou une opération, et le Flag peut porter les données qui lui sont propres.

Une fonction peut exiger une entité accompagnée d'un Flag précis. Son contrat de type exprime alors l'état attendu. Par exemple, une fonction peut demander un utilisateur dont la majorité a été établie.

Les Flags permettent de représenter des variations métier sans créer une déclinaison d'entité pour chaque état, comme `MajorUserEntity`, ni dupliquer les repositories, mappers et autres fonctions associés. Une même entité peut accumuler plusieurs états indépendants tout en conservant sa structure et son écosystème existant.

## Exemple

`User.Entity` représente un utilisateur avec un âge. Le Flag `Major` représente sa majorité et porte l'âge sur lequel elle repose. La fonction `isMajor` vérifie cet âge. Si l'utilisateur est majeur, elle lui associe le Flag et retourne un `Right`. Sinon, elle retourne un `Left`.

La fonction `drinkAlcohol` exige un `User.Entity & Major`. Après une vérification réussie, l'utilisateur extrait du résultat satisfait ce contrat :

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/flag/index.ts-->
```

La définition de l'entité et de ses NewTypes est disponible ici :

<details>
<summary>Voir flag/user.ts</summary>

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/flag/user.ts-->
```

</details>

Un utilisateur dont la majorité n'a pas été établie ne possède pas le Flag requis. TypeScript refuse donc cet appel :

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/flag/error.ts-->
```

## Fonctionnement

La définition d'un Flag associe un nom, un type de payload et une structure d'entité. Elle produit un handler qui permet notamment d'ajouter le Flag à une entité. `GetFlag` récupère le type de ce Flag pour l'utiliser dans les contrats métier.

Le modèle doit définir l'autorité qui établit l'état. Dans l'exemple, cette responsabilité appartient à `isMajor`. Une autre condition pourrait être établie par une opération métier. Une fois l'état établi, cette fonction associe le Flag à l'entité avec `append`.

`append` ne vérifie pas lui-même la règle métier. Il associe le Flag et sa payload à l'entité reçue. Le contrat TypeScript garantit la présence du Flag, à condition que le code métier l'ait attribué correctement et que l'état n'ait pas été rendu caduc depuis. De même, `has` reconnaît un Flag déjà présent sans revérifier la condition qu'il représente.

## Définir un Flag

```ts
export function createFlag<
	GenericName extends Capitalize<string>,
	GenericPayload extends unknown,
	GenericEntityStructure extends EntityStructure,
>(
	name: GenericName,
): FlagHandler<
	GenericName,
	DDataStructure.StructureValue<GenericEntityStructure>,
	GenericPayload
>;
```

- `GenericName` : nom littéral du Flag, commençant par une majuscule.
- `GenericPayload` : type des données associées au Flag. Utiliser `undefined` si aucune donnée n'est nécessaire.
- `GenericEntityStructure` : type de la structure de l'entité concernée, obtenu avec `typeof`.
- `name` : nom du Flag, correspondant à `GenericName`.

La fonction retourne un handler typé pour cette entité, ce nom et cette payload. Deux handlers utilisant le même nom désignent la même entrée de Flag sur une entité. Choisir des noms distincts pour des états différents.

## Récupérer le type

```ts
type Major = DModeling.GetFlag<typeof Major>;
```

`GetFlag` extrait du handler le type du Flag, avec son nom et le type de payload déclaré. L'intersection `User.Entity & Major` décrit une entité `User` qui porte ce Flag. Elle permet à une fonction d'exiger cet état dans son paramètre.

## Méthodes et propriétés

Les signatures des méthodes sont présentées comme des déclarations de fonctions pour faciliter leur lecture. Elles décrivent les méthodes du handler et ne sont pas des fonctions indépendantes. Les noms `GenericEntity`, `GenericName` et `GenericPayload` représentent respectivement le type d'entité, le nom et le type de payload associés au handler.

### name

```ts
declare const name: GenericName;
```

`handler.name` donne le nom du Flag. Cette propriété est en lecture seule et conserve le type littéral du nom fourni à `createFlag`.

### append

```ts
declare function append<
	GenericInputEntity extends GenericEntity,
	const GenericInputPayload extends GenericPayload,
>(
	entity: GenericInputEntity,
	value: GenericInputPayload,
): GenericInputEntity & Flag<GenericName, GenericInputPayload>;

declare function append<
	GenericInputEntity extends GenericEntity,
	const GenericInputPayload extends GenericPayload,
>(
	value: GenericInputPayload,
): (
	entity: GenericInputEntity,
) => GenericInputEntity & Flag<GenericName, GenericInputPayload>;
```

- `entity` : entité à laquelle associer le Flag, transmise directement ou à la fonction retournée.
- `value` : payload à associer au Flag, y compris `undefined` pour un Flag sans données.

`append` retourne une nouvelle valeur enrichie et ne modifie pas l'entité reçue. Le type conserve celui de l'entrée et le type précis de la payload. Les autres Flags sont conservés. Une nouvelle association de même nom remplace sa payload à l'exécution. La forme curifiée s'emploie notamment dans un `pipe`.

Dans l'exemple principal, `isMajor` établit la majorité avant d'appeler `Major.append(user, user.age)`. L'âge reste une propriété de l'utilisateur et devient aussi la payload du Flag.

### has

```ts
declare function has<
	GenericInputEntity extends GenericEntity,
>(
	entity: GenericInputEntity,
): entity is Extract<
	GenericInputEntity,
	Flag<GenericName, any>
>;
```

`has` retourne `true` si l'entité porte ce Flag, même si sa payload vaut `undefined`. Cette méthode reconnaît la présence du Flag sans vérifier à nouveau l'état métier.

Son prédicat sélectionne les membres de l'union d'entrée déjà typés avec ce Flag. Pour obtenir une discrimination, l'union doit donc contenir une branche portant le Flag. Une entité simplement typée `User.Entity` ne devient pas arbitrairement `User.Entity & Major` après cet appel.

### getPayload

```ts
declare function getPayload<
	GenericInputEntity extends GenericEntity & Flag<GenericName, GenericPayload>,
>(
	entity: GenericInputEntity,
): DKind.GetValue<
	typeof flagKind,
	GenericInputEntity
>[GenericName];
```

`getPayload` retourne les données associées au Flag. Son paramètre doit déjà porter le Flag au niveau TypeScript, par exemple dans une branche reconnue par `has` :

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/flag/payload.ts-->
```

La valeur retournée est celle qui a été fournie à `append`. Ici, c'est l'âge enregistré lors de la qualification, avec la garantie qu'il est supérieur ou égal à 18. Ce n'est pas une nouvelle lecture ou vérification de l'âge de l'utilisateur.

### Composer plusieurs Flags

Une même entité peut porter plusieurs états indépendants. Ici, un utilisateur doit être majeur et avoir moins de cinq emprunts pour emprunter un livre réservé aux adultes. Chaque condition est vérifiée avant l'ajout du Flag correspondant :

```ts twoslash
<!--@include: @/examples/v1/api/lang/modeling/flag/composition.ts-->
```

L'intersection dans le paramètre de `borrowRestrictedBook` exige les deux Flags. Le `pipe` conserve le premier Flag lors de l'association du second.

## Évolution de l'entité

`Entity.update` construit une nouvelle entité à partir des propriétés déclarées. Les Flags de l'ancienne valeur ne sont pas transmis à la nouvelle. Si une opération a besoin de ces états, le code métier doit les établir à nouveau sur l'entité obtenue.

La méthode `update` ne vérifie pas les nouvelles valeurs. Elle attend des propriétés dont les types métier sont déjà établis. Consultez [Entity.update](/fr/v1/api/lang/modeling/entity#update) pour son fonctionnement et son exemple.

## Voir aussi

- [Entity](/fr/v1/api/lang/modeling/entity) : définir une entité et reconstruire ses propriétés avec `update`.
- [Fact](/fr/v1/api/lang/modeling/fact) : représenter une transition métier de l'entité.
