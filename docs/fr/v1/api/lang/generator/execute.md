---
title: "DGenerator.execute - Référence API Generator"
description: "DGenerator.execute consomme un itérable sans conserver ses valeurs."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "asyncReduce"
  link: "/fr/v1/api/lang/generator/asyncReduce"
next:
  text: "Generator"
  link: "/fr/v1/api/lang/generator/"
---

# execute

`DGenerator.execute` parcourt une séquence jusqu’à sa fin sans conserver les valeurs produites. Les opérations comme `map` construisent un générateur dont le travail est différé. `execute` déclenche ce travail lorsque ses valeurs ne sont utiles que pour leurs effets.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/execute.ts-->
```

La construction de `alerts` ne parcourt pas le journal et n’écrit aucune alerte. `execute` demande les entrées et déclenche `writeAlert` pour chaque erreur. Pour le journal distant, la promesse retournée se résout lorsque toutes les alertes correspondantes ont été envoyées.

## Syntaxe

```ts
export function execute<
	GenericIterator extends AsyncIterable<unknown> | Iterable<unknown>,
>(
	iterator: GenericIterator,
): GenericIterator extends AsyncIterable<unknown> ? Promise<void> : DCommon.EscapeVoid;
```

## Paramètres

- `iterator` : itérable synchrone ou asynchrone à consommer entièrement.

## Valeur de retour

Retourne `undefined` pour un itérable synchrone et une promesse résolue sans valeur pour un itérable asynchrone. Les valeurs émises sont ignorées. Les effets des étapes parcourues ont lieu pendant la consommation et les erreurs se propagent. Une séquence infinie ne termine pas spontanément.

Si un objet implémente les deux protocoles, l’implémentation utilise son itérateur synchrone. Le type conditionnel privilégie toutefois `Promise<void>` lorsqu’il est aussi typé `AsyncIterable`.

## Voir aussi

- [DGenerator.map](/fr/v1/api/lang/generator/map) : construire une séquence de transformations synchrones.
- [DGenerator.asyncMap](/fr/v1/api/lang/generator/asyncMap) : construire une séquence de transformations asynchrones.
- [DGenerator.reduce](/fr/v1/api/lang/generator/reduce) : consommer une séquence en construisant un résultat.
