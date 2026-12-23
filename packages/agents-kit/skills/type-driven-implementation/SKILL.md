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

## Satisfaire les contrats du domaine

Le domaine définit les règles et transitions ; l'application satisfait ses demandes avec des ports, réalisés par l'infrastructure. Pour modifier ces règles, utiliser `duplojs-type-driven-modeling`. Appliquer les étapes correspondant aux couches concernées.

1. **Lire le contrat.** Partir de l'opération ou du port concerné, puis examiner ses préconditions et les opérations qui établissent ses garanties. Pour un agrégat, lire aussi les faits appelés. Avant de répartir les responsabilités, lire `docs/concepts/05-type-driven-design/01-architecture/10-boundaries.md`.
2. **Déclarer les ports.** Rechercher le repository du domaine correspondant et en hériter, même si le use case n'en utilise qu'une partie. Pour la sauvegarde, exiger un fait et conserver le type précis reçu. Lire `docs/concepts/05-type-driven-design/03-applications/20-ports.md` avant cette déclaration ; les refus techniques s'ajoutent via `AddAdditionalResultOnMethods`, sans modifier le domaine ni recopier ses méthodes.
3. **Raccorder le use case.** Déclarer ses dépendances avec Reader et satisfaire chaque demande du workflow avec les ports. Lire `docs/concepts/05-type-driven-design/03-applications/10-use-case.md` pour les préconditions, les commits, résolutions et itérations, ainsi que les garanties transactionnelles requises par le contrat. Conserver les décisions métier dans l'agrégat et propager les refus qui arrêtent l'exécution.
4. **Réaliser les adaptateurs.** Lire `docs/concepts/05-type-driven-design/04-infrastructure/10-implementation.md`. Établir réellement les garanties annoncées : appeler les qualifications du domaine pour obtenir les flags, puis ajouter les évidences après les vérifications correspondantes. Implémenter les résultats étendus avec `withAdditionalResult` et préserver les génériques du port.
5. **Assembler les dépendances.** Résoudre les Readers dans l'infrastructure selon cette même page, puis exposer les use cases aux points d'entrée. Pour un Resolver existant, consulter `docs/API/010-lang/10-invocation/10-resolver.ts`. Les lectures passent par les repositories ; le stockage concret reste dans leurs adaptateurs.

Vérifier le typage et les contrôles du projet sur les contrats réalisés, la propagation des refus et l'ordre des effets. Une règle métier manquante ou contradictoire appelle une clarification, sans affaiblir les garanties pour faire compiler le raccordement.
