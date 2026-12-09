---
title: "DDataStructure.createCodec - Référence API DataStructure"
description: "DDataStructure.createCodec définit la conversion d’une famille de valeurs entre sa représentation interne et une représentation externe."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "refine"
  link: "/fr/v1/api/lang/dataStructure/refine"
next:
  text: "createCodecs"
  link: "/fr/v1/api/lang/dataStructure/createCodecs"
---

# createCodec

`DDataStructure.createCodec` définit la conversion d’une famille de valeurs entre sa représentation interne et une représentation externe. L’encodage transforme la valeur interne vers la forme externe. Le décodage effectue la conversion inverse.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/createCodec/index.ts-->
```

## Syntaxe

```ts
export function createCodec<
	GenericFundamentalType extends FundamentalType = FundamentalType,
	GenericEncodedValue extends unknown = unknown,
>(
	fundamentalType: GenericFundamentalType,
	predicateEncode: (data: unknown) => data is GenericEncodedValue,
	encode: (
		data: FundamentalTypeValue<GenericFundamentalType>,
		self: Codec<GenericFundamentalType, GenericEncodedValue>,
		errorHandler?: GetErrorHandler,
	) => DCommon.MaybePromise<GenericEncodedValue | ErrorSymbol>,
	decode: (
		data: GenericEncodedValue,
		self: Codec<GenericFundamentalType, GenericEncodedValue>,
		errorHandler?: GetErrorHandler,
	) => DCommon.MaybePromise<FundamentalTypeValue<GenericFundamentalType> | ErrorSymbol>,
): Codec<GenericFundamentalType, GenericEncodedValue>;
```

## Paramètres

- `fundamentalType` : type fondamental auquel associer le codec, par exemple `TheNumber`.
- `predicateEncode` : prédicat qui reconnaît la représentation externe. Il est vérifié après l’encodage et avant le décodage.
- `encode` : conversion de la valeur interne vers la représentation externe.
- `decode` : conversion de la représentation externe vers la valeur interne.

Les callbacks de conversion reçoivent aussi le codec `self` et un gestionnaire d’erreur facultatif. Ils peuvent retourner une promesse ou `DDataStructure.ErrorSymbol` pour signaler un échec.

## Valeur de retour

Retourne un `Codec` à placer dans un contexte créé par `createCodecs`. La structure utilise ce contexte pour appliquer le codec aux valeurs du type fondamental rencontré.

Une structure vérifie son contrat pendant l’encodage et le décodage. Après décodage, ses contraintes restent appliquées. Une conversion impossible ou une représentation rejetée par le prédicat produit une erreur dans le résultat de la structure. Pour les traitements asynchrones, utilisez les méthodes asynchrones de la structure.

## Exemples complémentaires

### Utiliser les codecs fournis

`codecsJson` convertit les `bigint`, dates et durées Chrono en chaînes. `codecsString` convertit aussi les nombres, booléens, `null` et `undefined` vers une représentation textuelle. `codecsNativeChrono` convertit une date Chrono en `Date` JavaScript et une durée Chrono en nombre natif. Ces ensembles sont directement utilisables avec une structure. Les types sans codec associé conservent leur représentation.

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/createCodec/native.ts-->
```

## Voir aussi

- [DDataStructure.createCodecs](/fr/v1/api/lang/dataStructure/createCodecs) : regrouper les codecs utilisés par une structure.
