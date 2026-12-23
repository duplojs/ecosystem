---
name: duplojs-type-driven-implementation
description: "Implémenter les couches applicatives et techniques d'un domaine DuploJS : ports, use cases, adaptateurs et injection des dépendances, y compris lorsque le domaine est déjà écrit."
---

# Implémentation Type-Driven Design DuploJS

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
| Répartir les responsabilités et les dépendances | `docs/concepts/05-type-driven-design/01-architecture/10-boundaries.md` |
| Déclarer ou étendre un port | `docs/concepts/05-type-driven-design/03-applications/20-ports.md` |
| Raccorder un use case ou encadrer son exécution | `docs/concepts/05-type-driven-design/03-applications/10-use-case.md` |
| Réaliser un adaptateur | `docs/concepts/05-type-driven-design/04-infrastructure/10-implementation.md` |
| Satisfaire un contrat exigeant un flag ou un fait | `docs/concepts/05-type-driven-design/02-domains/10-entities.md` |
| Satisfaire un contrat exigeant une évidence | `docs/concepts/01-fundamental/06-modeling/50-evidence.ts` |
| Préparer un service ou une ressource technique | `docs/concepts/05-type-driven-design/04-infrastructure/20-providers.md` |
| Adapter les absences, refus et exceptions d'une dépendance | `docs/concepts/01-fundamental/03-either/50-external-results.ts` |

## Partir du domaine

**L'implémentation se plie au domaine.** L'application et l'infrastructure réalisent ses contrats ; leurs contraintes techniques ne déterminent ni ses règles ni sa réalisation. Conserver le domaine intact pour raccorder ces couches. Une évolution métier relève de `duplojs-type-driven-modeling` ; un contrat métier manquant ou contradictoire demande une clarification.

Partir de l'opération ou du port concerné : lire ses préconditions, les opérations qui établissent ses garanties et, pour un agrégat, les faits appelés. Étendre cette lecture seulement si une garantie ou une responsabilité reste inexpliquée. Appliquer `duplojs-fundamental` pour les traitements TypeScript, y compris les collections et flux des adaptateurs.

## Respecter les couches

Les imports entre couches suivent ces dépendances :

| Couche | Couches qu'elle peut importer |
| --- | --- |
| Domaine | Domaine uniquement |
| Application | Application et domaine |
| Infrastructure | Infrastructure, application et domaine |

Hors du domaine, utiliser ses types et ses structures pour typer, valider et hydrater les données. Les appels de comportement métier passent par ses qualifications et refinements pour établir les préconditions, puis par ses agrégats dans les use cases pour conduire les transitions. **Dans l'application et l'infrastructure, il est interdit d'appeler `Flag.append`, même curifié ou passé à `pipe`.** Appeler la qualification du domaine et sélectionner son résultat ; un filtre de stockage ne la remplace pas. Les appels de faits, `Entity.new` et `Entity.update` restent également internes au domaine.

Un point d'entrée peut lire par un repository et qualifier les données. Une lecture seule ne demande pas de use case de relais. Pour conduire un cycle de vie ou des effets métier, appeler un use case, qui appelle l'agrégat.

## Définir les ports applicatifs

**Hériter du repository correspondant.** Tout port représentant un repository du domaine l'étend, même si le use case n'en utilise qu'une partie. Conserver ainsi ses signatures, génériques, résultats, évidences et fonctions signées. Un port autonome décrit une capacité applicative sans repository métier correspondant.

**Prévoir les refus techniques dans le port.** Identifier les échecs prévisibles de chaque méthode et les représenter par des résultats `Either` explicites, indépendants d'une technologie. Lorsqu'une méthode héritée demande ces issues supplémentaires, faire étendre au port `DInvocation.AddAdditionalResultOnMethods<Repository, ResultsByMethod>`. Le domaine conserve son contrat ; l'application traite ou propage les résultats ajoutés jusqu'au consommateur. Consulter `docs/API/010-lang/10-invocation/10-additionalResult.ts` pour cette extension.

Pour sauvegarder une entité transmise par un commit, contraindre le générique à l'intersection de l'entité et de son union de faits, puis restituer le type précis reçu avec ses garanties. Une entité seule ne suffit pas. Associer l'interface du port à une constante de même nom créée avec `DInvocation.createPort`.

## Raccorder les use cases

Déclarer les dépendances avec `DInvocation.createReader`, séparément des paramètres métier. La signature du use case détermine les préconditions à préparer ou à recevoir déjà établies. Appeler l'agrégat et satisfaire chaque `commit`, `resolve` et `iterate` avec les ports via `DInvocation.consumeWorkflow`. Les décisions et transitions restent celles du domaine.

Sélectionner les issues qui permettent de poursuivre et propager les refus qui arrêtent l'exécution. Un `Left` arrête la consommation sans annuler les effets déjà exécutés ; la concurrence ne crée pas de transaction. Réaliser les garanties transactionnelles exigées avec les ports et adaptateurs concernés, en incluant toute la consommation du workflow. Effectuer les lectures de préconditions dans ce contexte ou rétablir leurs garanties à l'écriture. Prévoir le rollback sur `Left` comme sur exception ; les effets externes demandent leur propre coordination.

## Réaliser l'infrastructure

Avant d'implémenter une partie de l'infrastructure, rechercher les skills disponibles pour la technologie ou la responsabilité concernée et appliquer ceux qui sont pertinents.

**Consommer chaque service à travers un Provider.** Déclarer ce Provider dans `infrastructure/providers/` avant d'utiliser le service. C'est un adaptateur spécialisé dans sa consommation technique : il encapsule le client et expose uniquement les fonctions réellement utilisées. Il organise l'accès au service ; les décisions et garanties métier relèvent des contrats du domaine.

Les adaptateurs de repositories utilisent ces Providers pour réaliser les ports avec `createImplementation`. Lire et hydrater les données, puis obtenir les qualifications exigées auprès du domaine. **Ajouter uniquement les évidences exigées par le contrat métier réalisé**, après les lectures ou vérifications qui établissent leurs garanties. Ne pas inventer de preuve supplémentaire pour faire compiler l'implémentation.

Implémenter les méthodes aux résultats étendus avec `DInvocation.withAdditionalResult`. Ce helper restitue le contrat public par assertion : préserver réellement les relations génériques promises, notamment le type précis d'une entité reçue.

## Faire circuler les erreurs

Les fonctions réutilisables retournent les refus prévisibles sous forme d'`Either`. Les défaillances imprévues déjà levées par le runtime ou une dépendance remontent implicitement ; adapter en résultat les exceptions correspondant à un refus prévisible selon le concept indiqué plus haut.

Réserver l'ajout d'un `throw` ou l'usage d'un helper `OrThrow` à la consommation finale, uniquement sur demande explicite de l'utilisateur. Cette consommation clôt le traitement et n'est pas réutilisée par un autre traitement applicatif ; le framework peut encore l'invoquer et gérer ses exceptions. Cette possibilité reste facultative.

## Vérifier la modification

Lancer le typage et les contrôles prévus par le projet. Vérifier les garanties réalisées, les résultats techniques ajoutés, leur propagation et l'ordre des effets. Corriger les erreurs liées à la modification dans l'application et l'infrastructure en conservant les contrats du domaine ; signaler séparément les erreurs sans rapport.
