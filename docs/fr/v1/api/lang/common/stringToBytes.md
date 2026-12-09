---
title: "DCommon.stringToBytes | référence API Common"
description: "DCommon.stringToBytes convertit une quantité textuelle en octets."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "toRegExp"
  link: "/fr/v1/api/lang/common/toRegExp"
next:
  text: "stringToMillisecond"
  link: "/fr/v1/api/lang/common/stringToMillisecond"
---

# stringToBytes

`DCommon.stringToBytes` convertit une quantité avec unité en nombre d’octets. Un nombre fourni est déjà considéré comme un nombre d’octets.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/common/stringToBytes.ts-->
```

## Syntaxe

```ts
export type BytesInString = `${number}${"b" | "kb" | "mb" | "gb" | "tb" | "pb"}`;

export function stringToBytes(
	bytesInString: BytesInString | number,
): number;
```

## Paramètres

- `bytesInString` : nombre d’octets ou chaîne formée d’un nombre et d’une unité en minuscules, sans espace, par exemple `"1.5kb"`.

| Unité | Multiplicateur en octets |
| --- | ---: |
| `b` | 1 |
| `kb` | 1 024 |
| `mb` | 1 024² |
| `gb` | 1 024³ |
| `tb` | 1 024⁴ |
| `pb` | 1 024⁵ |

Ces préfixes utilisent donc une base binaire, même si leur écriture ressemble aux préfixes décimaux. Une chaîne représente une seule quantité, sans combinaison d’unités.

## Valeur de retour

Retourne le nombre d’octets. Une chaîne est convertie puis arrondie à l’entier inférieur. Un nombre est retourné tel quel, sans arrondi ni validation.

## Points d’attention

TypeScript vérifie la forme `${number}` suivie d’une unité acceptée, mais cette vérification ne garantit pas une interprétation identique à l’exécution. Le parseur cherche la première portion correspondant à des chiffres ou des points suivis d’une unité, sans ancrer la recherche. Il utilise ensuite `parseFloat`. Par exemple, `"-1kb"` est accepté par TypeScript mais interprété comme `"1kb"`, et `"1e3kb"` comme `"3kb"`. Les chaînes composées ou mal formées peuvent donc être partiellement interprétées. Une chaîne sans portion reconnue lève `InvalidBytesInStringError`.

Privilégiez des valeurs positives en écriture décimale simple et validez les entrées externes avant de les transmettre.

## Voir aussi

- [DCommon.stringToMillisecond](/fr/v1/api/lang/common/stringToMillisecond) : convertir des durées textuelles.
