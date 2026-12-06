---
title: "DPath.concatSegment | assembler des segments"
description: "DPath.concatSegment permet de assembler des segments."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "getParentFolderPath"
  link: "/fr/v1/api/lang/path/getParentFolderPath"
next:
  text: "resolveRelative"
  link: "/fr/v1/api/lang/path/resolveRelative"
---

# concatSegment

`DPath.concatSegment` assemble le texte de plusieurs segments sans insérer de séparateur. Utilisez cette fonction pour construire un nom, par exemple un nom de fichier et son extension. Pour joindre des chemins avec des séparateurs et résoudre `..`, utilisez plutôt `resolveRelative`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/path/concatSegment.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function concatSegment(
	newPart: string & Segment,
): (base: string & Segment) => string & Segment;
```

### Signature directe

```ts
export function concatSegment(
	base: string & Segment,
	newPart: string & Segment,
	...newParts: (string & Segment)[],
): string & Segment;
```

## Paramètres

- `base` : segment initial. Dans la forme curifiée, il est reçu par la fonction retournée.
- `newPart` : segment ajouté à la suite de `base`.
- `newParts` : segments supplémentaires ajoutés dans leur ordre, disponibles dans la forme directe.

## Valeur de retour

Retourne la chaîne assemblée avec la contrainte `Segment`. Aucun séparateur n’est ajouté et la contrainte `Path` n’est pas garantie par le type de retour.

## Voir aussi

- [DPath.resolveRelative](/fr/v1/api/lang/path/resolveRelative) : assembler des chemins en résolvant leurs segments.
- [DPath.declareSegment](/fr/v1/api/lang/path/declareSegment) : déclarer un segment littéral.
