---
name: duplojs-type-driven-modeling
description: "Concevoir ou modifier le domaine métier en Type-Driven Design DuploJS : entités, qualifications, faits, agrégats et contrats de repositories."
---

# Type-Driven Modeling DuploJS

## Trouver les concepts

Appliquer la démarche du skill et lire les ressources indiquées lorsque leur condition est rencontrée. Pour rechercher un concept ou un mécanisme non couvert, consulter `docs/concepts.llms.md` du package `@duplojs/agents-kit`.

Le setup indique ce chemin dans `AGENTS.md` ou `CLAUDE.md`, relativement à leur dossier. Les chemins `docs/` partent du package installé, même avec `--copy`. Les références du skill partent de son dossier ; les liens d'un document se résolvent depuis ce document.

Si le chemin du routeur manque, le retrouver depuis le projet consommateur :

```sh
node --input-type=module -e 'import { fileURLToPath } from "node:url"; console.log(fileURLToPath(import.meta.resolve("@duplojs/agents-kit/docs/concepts.llms.md")))'
```

## Références

| Intervention | Ressource à lire |
| --- | --- |
| Situer une responsabilité métier | `docs/concepts/05-type-driven-design/01-architecture/10-boundaries.md` |
| Modèle, qualification, Flag ou Fact | `docs/concepts/05-type-driven-design/02-domains/10-entities.md` |
| Agrégat, preuves exigées et déroulement métier | `docs/concepts/05-type-driven-design/02-domains/20-aggregates.md` |
| Capacité extérieure requise par le domaine | `docs/concepts/05-type-driven-design/02-domains/30-repositories.md` |
| Relation entre plusieurs entités | `docs/concepts/05-type-driven-design/02-domains/40-refinements.md` |
| Contrainte personnalisée | `docs/concepts/01-fundamental/01-constraint/40-custom-constraint.ts` et `docs/concepts/01-fundamental/04-data-structure/20-constraint.ts` |
| Contrat exigeant une évidence | `docs/concepts/01-fundamental/06-modeling/50-evidence.ts` et `docs/API/010-lang/10-invocation/10-evidence.ts` |
| Contrat exigeant SignedFunction | `docs/concepts/01-fundamental/06-modeling/60-signed-function.ts` |

## Faire évoluer le contrat métier

TDD désigne ici le Type-Driven Design. Ce skill concerne le domaine ; l'implémentation des ports, use cases et adaptateurs relève de `duplojs-type-driven-implementation`.

Partir de l'opération concernée : lire son contrat, l'agrégat et les faits appelés, puis les opérations qui établissent ses préconditions. Étendre cette lecture seulement si une garantie ou une responsabilité reste inexpliquée.

## Choisir la garantie

| Mécanisme | Ce qu'il certifie |
| --- | --- |
| `Flag` | Un état de l'entité, déterminable à partir de ses seules données. Un identifiant référençant une autre valeur ne suffit pas à certifier une condition dépendant de cette valeur extérieure. |
| Contrainte de typage | Une propriété vérifiable sur la valeur seule, y compris les éléments d'une collection. Elle peut qualifier toute structure, sans exiger une provenance particulière. |
| `Evidence` | Le passage d'une valeur par une opération qui établit la garantie attendue. Elle peut porter sur un champ, une entité ou un contexte combinant plusieurs valeurs, notamment pour certifier leur relation. |

Référencer une évidence avec `DInvocation.GetEvidenceResult` pour un résultat de fonction ou `DInvocation.GetEvidenceParameters` pour une valeur de ses paramètres, en ciblant la fonction et l'évidence attendue. Ces types parcourent les `Promise`, les `Either` et les `Generator`/`AsyncGenerator` (valeurs `yield` et `return`). `DInvocation.EvidenceResult` associe une issue à sa preuve, produite après la vérification effective. Employer des noms d'évidence distincts pour des provenances distinctes : à valeur et évidence identiques, les contrats restent compatibles.

Pour une contrainte personnalisée, déclarer une `DCommon.Constraint` et un predicate qui vérifie réellement la propriété. L'intégrer au besoin avec `DDataStructure.refine`. Les helpers peuvent ensuite exiger cette contrainte et exploiter ses conséquences garanties, par exemple retourner un élément satisfaisant la propriété lorsque son existence est prouvée.

**Exiger les garanties dès les paramètres.** Lorsqu'une fonction attend une donnée dans un état précis, exprimer cette précondition dans sa signature : entité avec flag, valeur contrainte ou évidence extraite du contrat d'une fonction. L'appelant fournit la donnée déjà qualifiée ; la fonction consomme la garantie établie en amont, sans refaire sa vérification. Les vérifications runtime appartiennent aux opérations qui établissent ces garanties.

**Vérifier la garantie dans le type.** `Entity.new` et `Entity.update` assemblent des valeurs typées sans les valider. Chaque invariant métier requis doit donc être exigible dans le type accepté : contrainte typée, predicate de refinement qui l'ajoute, ou identité d'un `NewType` obtenu après validation. Un `refine` booléen ou une regex sans empreinte de type laisse sinon passer une valeur non conforme à la construction. Une regex portée par un `NewType` validé conserve cette garantie via son identité. Signaler toute règle vérifiée au runtime mais absente du contrat de type, et proposer une modélisation qui la rende exigible.

## Implémenter le cycle de vie

Une `Fact` porte une création ou une modification métier ; un `Flag` certifie dans le typage un état courant de l'entité. L'absence d'un flag signifie que cet état n'est pas certifié, sans prouver que l'entité est dans un autre état.

1. **Créer et modifier l'entité dans un fait.** Création, modification de propriété et changement d'état passent par une `Fact`, même si l'état nommé reste identique. Utiliser `Entity.new` dans le fait de création et `Entity.update` dans les faits de modification. Un fait modifie une seule entité cible. Appliquer le fait avec sa payload d'événement. L'ajout de flags est facultatif et limité aux conditions établies par le fait. Poursuivre avec la valeur retournée : `update` ne conserve automatiquement ni les anciens flags ni le fait précédent.

2. **Qualifier à partir des champs.** La condition d'un flag doit être entièrement déterminable par les champs de l'entité seule. Pour les données propres à chaque état, privilégier une union de `TaggedObject` dans le champ concerné. Une fonction de refinement de l'entité vérifie ces champs, appose le flag correspondant et retourne un `DEither.Result` par condition reconnue, sans modifier les propriétés métier. **Seuls un refinement de l'entité propriétaire du flag ou un fait de cette même entité établissant sa condition peuvent apposer ce flag.** Tout autre code appelle ces opérations pour obtenir l'entité qualifiée.

3. **Sélectionner l'entité qualifiée.** Pour satisfaire un paramètre typé par l'intersection entité–flag, l'appelant discrimine les résultats du refinement et sélectionne l'issue requise. Pour distinguer les qualifications déjà établies sur une entité, tester les flags qu'elle porte.

## Organiser les contrats du domaine

Sous `domains/`, ranger les déclarations ainsi :

| Élément | Emplacement |
| --- | --- |
| Entité, types associés, structures, états, flags et refinements propres à l'entité | `entities/<entité>/index.ts`, regroupés dans son namespace |
| Faits d'une entité | `entities/<entité>/facts/<fait>.ts` |
| Agrégats | `aggregates/<opération>.ts` |
| Contrats de repositories | `repositories/<repository>.ts` |
| Refinements combinant plusieurs valeurs | `refinements/<qualification>.ts` |
| Types et structures hors entités | `types/<type>.ts` |

- **Repositories : exprimer les besoins extérieurs.** Déclarer uniquement les capacités, les résultats et les garanties dont le domaine a besoin. Une méthode peut prévoir plusieurs issues métier, selon les décisions à prendre. Les erreurs d'exécution purement techniques restent hors de ce contrat.
- **Refinements : qualifier plusieurs valeurs ensemble.** Écrire des fonctions pures vérifiant une relation entre plusieurs valeurs, notamment des entités de modèles différents. Retourner le contexte vérifié avec une évidence, exigible par les opérations qui dépendent de cette relation. Cette qualification commune appartient à ce refinement, plutôt qu'à l'une des entités.
- **Types : modéliser hors des entités.** Déclarer ici les types et structures métier qui ne relèvent pas d'une entité, notamment ceux des agrégats et workflows. Composer les contraintes utiles ; choisir un `NewType` lorsqu'une identité métier distincte est nécessaire.
- **Agrégats : orchestrer l'opération métier.** Coordonner les faits, leur ordre et leurs enchaînements conditionnels, y compris entre plusieurs entités. Cette coordination exprime la transaction métier : quelles transitions doivent être liées pour accomplir l'opération. Garder l'agrégat pur ; exprimer ses besoins extérieurs avec `commit`, `resolve` et `iterate` lorsqu'un workflow est nécessaire. Le workflow seul ne garantit pas l'atomicité des effets.

## Vérifier la modification

Vérifier les types acceptés/refusés et les transitions attendues. Toujours lancer la commande de typage prévue par le projet et corriger les erreurs liées directement ou indirectement aux créations ou modifications du domaine, y compris dans leurs appelants. Signaler séparément les erreurs sans rapport, sans élargir la modification pour les corriger.

Une décision métier manquante ou contradictoire demande une clarification, sans affaiblir les préconditions pour faire compiler le code.
