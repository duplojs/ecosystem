---
title: "DDataStructure.record | référence API DataStructure"
description: "DDataStructure.record : décrit un objet dont les noms de propriétés suivent une même structure de clé et dont les valeurs suivent une même structure."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "array"
  link: "/fr/v1/api/lang/dataStructure/array"
next:
  text: "union"
  link: "/fr/v1/api/lang/dataStructure/union"
---

# record

`DDataStructure.record` décrit un objet dont les noms de propriétés suivent une même structure de clé et dont les valeurs suivent une même structure. Utilisez-le pour un dictionnaire de clés variables. Pour des propriétés connues ayant chacune leur propre structure, utilisez `object`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/record/index.ts-->
```

## Syntaxe

```ts
export function record<
	GenericKey extends UnionStructure<string> | TypeStructure<string>,
	GenericValueStructure extends Structure,
	const GenericConstraints extends readonly Constraint<
		RecordStructureValue<GenericKey, GenericValueStructure>
	>[] = readonly [],
>(
	key: GenericKey,
	value: GenericValueStructure,
	constraints?: GenericConstraints,
): NoInfer<RecordStructure<
	RecordStructureValue<GenericKey, GenericValueStructure>,
	readonly [...GenericConstraints]
>>;
```

## Paramètres

- `key` : structure de chaîne ou union de structures de chaînes, par exemple `string()` ou des littéraux de chaînes.
- `value` : structure commune aux valeurs.
- `constraints` : contraintes appliquées au record entier. Aucune par défaut.

## Valeur de retour

Retourne une `RecordStructure`. `StructureValue` extrait un objet en lecture seule dont les clés et les valeurs correspondent aux structures fournies.

## Points d’attention

Avec une clé `string()`, seules les clés présentes sont vérifiées et le type ne garantit pas la présence d’une clé arbitraire. Avec des clés littérales, chaque clé attendue est vérifiée et les autres sont refusées par `check` et `is`. Une clé littérale absente est vérifiée avec `undefined` et peut donc être absente si la structure de valeur l’accepte. `parse` reconstruit le record et, pour des clés littérales, ne conserve que les clés décrites.

## Exemples complémentaires

### Limiter les clés à des littéraux

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/record/keys.ts-->
```

## Voir aussi

- [DDataStructure.object](/fr/v1/api/lang/dataStructure/object) : Décrire explicitement des propriétés différentes.
- [DDataStructure.literal](/fr/v1/api/lang/dataStructure/literal) : Définir un ensemble de clés littérales.
