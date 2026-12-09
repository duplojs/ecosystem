---
title: "DataStructure - Référence API de Lang"
description: "Décrire, valider et convertir des données avec DDataStructure."
outline: [2, 3]
lastUpdated: false
pageClass: docs-layout-api-index
prev:
  text: "Lang"
  link: "/fr/v1/api/lang/"
next:
  text: "string"
  link: "/fr/v1/api/lang/dataStructure/string"
---

# DataStructure

`DDataStructure` permet de décrire un contrat de données utilisable à la fois par TypeScript et à l’exécution. Une structure peut vérifier une donnée inconnue, par exemple à l’entrée d’une application, et fournir une valeur typée lorsque la validation réussit. Le type correspondant au contrat peut être extrait avec `StructureValue`.

Les structures décrivent des valeurs simples, des littéraux, des objets, des tableaux ou des alternatives. Elles se composent et se réutilisent pour représenter des données imbriquées. Une structure différée permet aussi de définir des données récursives, comme un arbre dont les enfants ont la même forme que leur parent.

Les contraintes ajoutent des règles au contrat, comme une borne numérique ou un format de chaîne. Elles sont vérifiées à l’exécution et peuvent enrichir le type de la valeur validée. La méthode `check` retourne un résultat explicite qui contient la valeur ou une erreur structurée. La méthode `is` permet de vérifier une valeur sans obtenir le détail des erreurs.

Les codecs convertissent les valeurs entre leur représentation interne et une représentation externe adaptée au transport ou au stockage. Ils sont associés aux types fondamentaux des données, ce qui permet à une même structure de les appliquer à ses éléments. Un interpréteur peut ensuite transformer les détails des erreurs de validation ou de conversion en messages adaptés au contexte.

## Comment faire les imports ?

Le sous-export donne accès aux fonctionnalités du domaine et facilite le tree shaking. Le package principal expose aussi les namespaces `DDataStructure` et `DS`.

```ts
import * as DDataStructure from "@duplojs/lang/dataStructure";
import { DDataStructure } from "@duplojs/lang";
import { DS } from "@duplojs/lang";
```

Ces imports sont des alternatives. Le nom du namespace importé peut être adapté dans chaque cas.

## Décrire des valeurs simples

### [string](/fr/v1/api/lang/dataStructure/string)

Décrit une chaîne de caractères.

### [number](/fr/v1/api/lang/dataStructure/number)

Décrit un nombre fini.

### [bigint](/fr/v1/api/lang/dataStructure/bigint)

Décrit un entier de type `bigint`.

### [boolean](/fr/v1/api/lang/dataStructure/boolean)

Décrit un booléen.

### [date](/fr/v1/api/lang/dataStructure/date)

Décrit un instant Chrono `TheDate`.

### [time](/fr/v1/api/lang/dataStructure/time)

Décrit une durée Chrono `TheTime`.

### [null](/fr/v1/api/lang/dataStructure/null)

Décrit la valeur `null`.

### [undefined](/fr/v1/api/lang/dataStructure/undefined)

Décrit la valeur `undefined`.

### [literal](/fr/v1/api/lang/dataStructure/literal)

Décrit une ou plusieurs valeurs littérales.

## Composer des structures

### [object](/fr/v1/api/lang/dataStructure/object)

Décrit un objet à partir des structures de ses propriétés.

### [array](/fr/v1/api/lang/dataStructure/array)

Décrit un tableau à partir de la structure de ses éléments.

### [record](/fr/v1/api/lang/dataStructure/record)

Décrit un objet à partir des structures de ses clés et de ses valeurs.

### [union](/fr/v1/api/lang/dataStructure/union)

Accepte une valeur qui correspond à l’une des structures proposées.

### [optional](/fr/v1/api/lang/dataStructure/optional)

Ajoute `undefined` aux valeurs acceptées par une structure.

### [nullable](/fr/v1/api/lang/dataStructure/nullable)

Ajoute `null` aux valeurs acceptées par une structure.

### [lazy](/fr/v1/api/lang/dataStructure/lazy)

Diffère la résolution d’une structure, notamment pour les données récursives.

### [unwrapLazy](/fr/v1/api/lang/dataStructure/unwrapLazy)

Résout une structure différée et retourne la structure contenue.

## Transformer une structure objet

### [extend](/fr/v1/api/lang/dataStructure/extend)

Ajoute ou remplace des propriétés d’une structure objet.

### [partial](/fr/v1/api/lang/dataStructure/partial)

Rend optionnelles toutes les propriétés d’une structure objet.

### [required](/fr/v1/api/lang/dataStructure/required)

Rend obligatoires les propriétés qui acceptent `undefined`.

## Contraindre les nombres

### [greaterThan](/fr/v1/api/lang/dataStructure/greaterThan)

Exige un nombre strictement supérieur à un seuil.

### [greaterThanOrEqual](/fr/v1/api/lang/dataStructure/greaterThanOrEqual)

Exige un nombre supérieur ou égal à un seuil.

### [lessThan](/fr/v1/api/lang/dataStructure/lessThan)

Exige un nombre strictement inférieur à un seuil.

### [lessThanOrEqual](/fr/v1/api/lang/dataStructure/lessThanOrEqual)

Exige un nombre inférieur ou égal à un seuil.

### [betweenThan](/fr/v1/api/lang/dataStructure/betweenThan)

Exige un nombre strictement compris entre deux bornes.

### [betweenThanOrEqual](/fr/v1/api/lang/dataStructure/betweenThanOrEqual)

Exige un nombre compris entre deux bornes incluses.

### [positive](/fr/v1/api/lang/dataStructure/positive)

Exige un nombre positif ou nul.

### [strictPositive](/fr/v1/api/lang/dataStructure/strictPositive)

Exige un nombre strictement positif.

### [negative](/fr/v1/api/lang/dataStructure/negative)

Exige un nombre négatif ou nul.

### [strictNegative](/fr/v1/api/lang/dataStructure/strictNegative)

Exige un nombre strictement négatif.

### [notZero](/fr/v1/api/lang/dataStructure/notZero)

Refuse le nombre zéro.

### [integer](/fr/v1/api/lang/dataStructure/integer)

Exige un nombre entier.

### [safe](/fr/v1/api/lang/dataStructure/safe)

Exige un nombre fini strictement compris entre les bornes de précision sûre.

### [even](/fr/v1/api/lang/dataStructure/even)

Exige un nombre dont le reste de la division par deux est nul.

### [odd](/fr/v1/api/lang/dataStructure/odd)

Exige un nombre dont le reste de la division par deux est non nul.

### [multipleOf](/fr/v1/api/lang/dataStructure/multipleOf)

Exige un multiple du nombre indiqué.

## Contraindre les chaînes de caractères

### [notEmpty](/fr/v1/api/lang/dataStructure/notEmpty)

Refuse les chaînes vides.

### [minCharacters](/fr/v1/api/lang/dataStructure/minCharacters)

Exige une longueur minimale.

### [maxCharacters](/fr/v1/api/lang/dataStructure/maxCharacters)

Exige une longueur maximale.

### [stringLengthEqual](/fr/v1/api/lang/dataStructure/stringLengthEqual)

Exige une longueur exacte.

### [allowedCharacters](/fr/v1/api/lang/dataStructure/allowedCharacters)

Limite les caractères autorisés.

### [trimmed](/fr/v1/api/lang/dataStructure/trimmed)

Exige une chaîne sans espaces périphériques.

### [startsWith](/fr/v1/api/lang/dataStructure/startsWith)

Exige un préfixe donné.

### [endsWith](/fr/v1/api/lang/dataStructure/endsWith)

Exige un suffixe donné.

### [include](/fr/v1/api/lang/dataStructure/include)

Exige la présence d’une sous-chaîne donnée.

### [regex](/fr/v1/api/lang/dataStructure/regex)

Exige une correspondance avec une expression régulière.

### [numberInString](/fr/v1/api/lang/dataStructure/numberInString)

Exige une chaîne qui représente un nombre.

### [email](/fr/v1/api/lang/dataStructure/email)

Exige une adresse e-mail au format reconnu.

### [url](/fr/v1/api/lang/dataStructure/url)

Exige une URL acceptée par le constructeur JavaScript.

### [uuid](/fr/v1/api/lang/dataStructure/uuid)

Exige un UUID au format reconnu.

### [path](/fr/v1/api/lang/dataStructure/path)

Exige une chaîne qui représente un chemin.

### [absolutePath](/fr/v1/api/lang/dataStructure/absolutePath)

Exige une chaîne qui représente un chemin absolu.

### [segmentPath](/fr/v1/api/lang/dataStructure/segmentPath)

Exige une chaîne qui représente un segment de chemin.

## Contraindre les tableaux

### [minElements](/fr/v1/api/lang/dataStructure/minElements)

Exige un nombre minimal d’éléments.

### [maxElements](/fr/v1/api/lang/dataStructure/maxElements)

Exige un nombre maximal d’éléments.

### [arrayLengthEqual](/fr/v1/api/lang/dataStructure/arrayLengthEqual)

Exige un nombre exact d’éléments.

## Créer une contrainte personnalisée

### [refine](/fr/v1/api/lang/dataStructure/refine)

Crée une contrainte à partir d’une condition personnalisée.

## Encoder et décoder les données

### [createCodec](/fr/v1/api/lang/dataStructure/createCodec)

Crée un codec entre la valeur interne d’un type fondamental et sa représentation encodée.

### [createCodecs](/fr/v1/api/lang/dataStructure/createCodecs)

Regroupe des codecs dans un contexte associé aux types fondamentaux.

## Identifier une structure

### [isOptional](/fr/v1/api/lang/dataStructure/isOptional)

Détecte une structure `undefined` ou une union qui la contient.

### [isNullable](/fr/v1/api/lang/dataStructure/isNullable)

Détecte une structure `null` ou une union qui la contient.

### [isUndefinedStructure](/fr/v1/api/lang/dataStructure/isUndefinedStructure)

Vérifie si une structure représente exactement `undefined`.

### [isNullStructure](/fr/v1/api/lang/dataStructure/isNullStructure)

Vérifie si une structure représente exactement `null`.

### [fundamentalTypeIdentifier](/fr/v1/api/lang/dataStructure/fundamentalTypeIdentifier)

Identifie un type fondamental selon son kind.

### [typeIdentifier](/fr/v1/api/lang/dataStructure/typeIdentifier)

Identifie un type selon son kind.

### [structureIdentifier](/fr/v1/api/lang/dataStructure/structureIdentifier)

Identifie un structure selon son kind.

### [constraintIdentifier](/fr/v1/api/lang/dataStructure/constraintIdentifier)

Identifie une contrainte selon son kind.

### [typeStructureIdentifier](/fr/v1/api/lang/dataStructure/typeStructureIdentifier)

Identifie une structure de type selon son type et affine son type TypeScript.

## Interpréter les erreurs

### [createErrorInterpreter](/fr/v1/api/lang/dataStructure/createErrorInterpreter)

Enrichit les issues d’une erreur de validation ou de codec avec des messages interprétés.
