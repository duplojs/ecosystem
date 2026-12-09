---
title: "DDataStructure.createErrorInterpreter - Référence API DataStructure"
description: "DDataStructure.createErrorInterpreter crée une fonction qui enrichit les issues d’une erreur de validation ou de conversion avec des messages."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "typeStructureIdentifier"
  link: "/fr/v1/api/lang/dataStructure/typeStructureIdentifier"
next:
  text: "DataStructure"
  link: "/fr/v1/api/lang/dataStructure/"
---

# createErrorInterpreter

`DDataStructure.createErrorInterpreter` crée une fonction qui enrichit les issues d’une erreur de validation ou de conversion avec des messages. L’erreur brute décrit les problèmes rencontrés. L’interprétation associe à chaque issue les messages disponibles pour sa source et, si elle existe, sa sous-source.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/createErrorInterpreter/index.ts-->
```

## Syntaxe

```ts
export function createErrorInterpreter(
	structureDictionary?: StructureDictionaryParams,
	codecDictionary?: CodecDictionaryParams,
): (error: Error) => readonly InterpretedIssues[];
```

## Paramètres

- `structureDictionary` : dictionnaire facultatif de callbacks indexés par le nom du kind d’une structure, d’un type ou d’une contrainte. Chaque callback reçoit la source typée et l’issue, puis retourne un message. Par défaut, le dictionnaire est vide.
- `codecDictionary` : tableau facultatif de couples `[codec, callback]`. Le callback reçoit le codec et l’issue d’encodage ou de décodage. La correspondance utilise l’identité de l’instance. Par défaut, le tableau est vide.

## Valeur de retour

Retourne une fonction qui reçoit une `Error` et renvoie ses issues enrichies. Chaque `interpretedMessage` peut contenir `source` et `subSource` pour les messages définis sur les instances, ainsi que `interpretedSource` et `interpretedSubSource` pour ceux produits par les dictionnaires. Les champs absents restent `undefined`.

Les dictionnaires fournis `defaultErrorInterpreterDataStructureDictionary` et `defaultErrorInterpreterCodecDictionary` définissent des messages anglais pour les structures, types, contraintes et codecs JSON ou string correspondants. Il faut les passer à `createErrorInterpreter` pour construire l’interpréteur. Le dictionnaire de codecs ne couvre pas `codecsNativeChrono`.

## Exemples complémentaires

### Personnaliser les messages existants

Un dictionnaire de structures peut être étendu par propagation puis surchargé pour certains kinds. Pour les codecs, placez les couples personnalisés avant les couples par défaut : le premier codec identique trouvé est utilisé.

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/createErrorInterpreter/custom.ts-->
```

`addMessage` permet aussi d’associer un message à une instance précise. Il reste distinct du message calculé par le dictionnaire.

## Voir aussi

- [DDataStructure.refine](/fr/v1/api/lang/dataStructure/refine) : définir une contrainte personnalisée.
- [DDataStructure.createCodec](/fr/v1/api/lang/dataStructure/createCodec) : définir une conversion dont les erreurs peuvent être interprétées.
