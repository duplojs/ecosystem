---
title: "DCommon.stringToMillisecond | référence API Common"
description: "DCommon.stringToMillisecond convertit des durées en millisecondes."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "stringToBytes"
  link: "/fr/v1/api/lang/common/stringToBytes"
next:
  text: "Common"
  link: "/fr/v1/api/lang/common/"
---

# stringToMillisecond

`DCommon.stringToMillisecond` convertit des durées avec unité en millisecondes et peut additionner plusieurs arguments.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/stringToMillisecond/index.ts-->
```

## Syntaxe

```ts
export type TimeInString = `${number}${"ms" | "s" | "m" | "h" | "d" | "w"}`;

export function stringToMillisecond(
	millisecondInString: TimeInString | number,
	...millisecondInStrings: (TimeInString | number)[]
): number;
```

## Paramètres

- `millisecondInString` : première durée, sous forme de nombre de millisecondes ou de chaîne contenant un nombre suivi d’une unité en minuscules.
- `millisecondInStrings` : durées supplémentaires, sous les mêmes formes. Fournissez chaque unité dans un argument distinct, par exemple `"1h", "30m"`.

| Unité | Durée | Multiplicateur en millisecondes |
| --- | --- | ---: |
| `ms` | milliseconde | 1 |
| `s` | seconde | 1 000 |
| `m` | minute | 60 000 |
| `h` | heure | 3 600 000 |
| `d` | jour | 86 400 000 |
| `w` | semaine de sept jours | 604 800 000 |

## Valeur de retour

Retourne un nombre de millisecondes. Chaque chaîne traitée est convertie puis arrondie à l’entier inférieur avant l’addition. Un nombre est retourné tel quel lorsqu’il est atteint et met fin au traitement des arguments suivants. De même, un argument supplémentaire égal à `0` arrête le traitement avant cet argument et les suivants.

## Points d’attention

TypeScript vérifie la forme `${number}` suivie d’une unité acceptée, mais cette vérification ne garantit pas une interprétation identique à l’exécution. Le parseur cherche la première portion contenant des chiffres ou des points suivis d’une unité, sans ancrer la recherche, puis utilise `parseFloat`. Ainsi `"-1s"` est interprété comme `"1s"`, `"1e3s"` comme `"3s"` et `"1h30m"` comme `"1h"` si ces chaînes atteignent le runtime. Une chaîne sans portion reconnue lève `InvalidMillisecondInStringError`.

Privilégiez des valeurs positives en écriture décimale simple et validez les entrées externes. Pour combiner des durées, placez les chaînes avant un éventuel nombre et évitez `0` parmi les arguments intermédiaires.

## Exemples complémentaires

### Nombre et arrêt du traitement

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/stringToMillisecond/usage.ts-->
```

## Voir aussi

- [DCommon.stringToBytes](/fr/v1/api/lang/common/stringToBytes) : convertir des quantités textuelles en octets.
- [DChrono.createTime](/fr/v1/api/lang/chrono/createTime) : construire une durée Chrono.
