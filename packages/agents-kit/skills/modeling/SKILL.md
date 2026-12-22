---
name: duplojs-modeling
description: "Modéliser le métier, ses règles et ses couches en Type-Driven Design DuploJS."
---

# Modélisation métier DuploJS

## Trouver les concepts

La documentation de `@duplojs/agents-kit` fait autorité. Les chemins `docs/` ci-dessous partent du package installé, même si ce skill est copié. Le setup indique son routeur dans `AGENTS.md` ou `CLAUDE.md`. À défaut :

```sh
node --input-type=module -e 'import { fileURLToPath } from "node:url"; console.log(fileURLToPath(import.meta.resolve("@duplojs/agents-kit/docs/concepts.llms.md")))'
```

Lire uniquement les ressources correspondant à la tâche. Pour un sujet absent du tableau, chercher dans `docs/concepts.llms.md` ou `docs/API.llms.md`, puis ouvrir la page choisie.

## Faire évoluer le contrat métier

TDD désigne ici le Type-Driven Design. Partir de l'opération concernée : lire son contrat, l'agrégat et les faits appelés, puis les opérations qui établissent ses préconditions. Étendre cette lecture seulement si une garantie ou une responsabilité reste inexpliquée.

| Intervention | Ressource à lire |
| --- | --- |
| Créer une couche ou changer ses responsabilités | `docs/concepts/05-type-driven-design/01-architecture/10-boundaries.md` |
| Modèle, qualification, Flag ou Fact | `docs/concepts/05-type-driven-design/02-domains/10-entities.md` |
| Agrégat, preuves exigées et déroulement métier | `docs/concepts/05-type-driven-design/02-domains/20-aggregates.md` |
| Capacité extérieure requise par le domaine | `docs/concepts/05-type-driven-design/02-domains/30-repositories.md` |
| Relation entre plusieurs entités | `docs/concepts/05-type-driven-design/02-domains/40-refinements.md` |
| Use case, effets, persistance ou transaction | `docs/concepts/05-type-driven-design/03-applications/10-use-case.md` |
| Contrat de port ou dépendance injectée | `docs/concepts/05-type-driven-design/03-applications/20-ports.md` |
| Implémenter un port ou raccorder HTTP/CLI | `docs/concepts/05-type-driven-design/04-infrastructure/10-implementation.md` |
| Contrat exigeant Evidence/GetEvidenceResult | `docs/concepts/01-fundamental/06-modeling/50-evidence.ts` |
| Contrat exigeant SignedFunction | `docs/concepts/01-fundamental/06-modeling/60-signed-function.ts` |

Les pages renvoient aux primitives et fixtures utiles. Pour un Resolver déjà présent, sa résolution est documentée dans `docs/API/010-lang/10-invocation/10-resolver.ts`.

Adapter les appelants sans retirer une précondition pour résoudre une difficulté technique. Vérifier les types acceptés/refusés, les transitions, la production réelle des preuves, l'ordre effets/persistance et l'arrêt des étapes dépendantes sur refus. Une décision métier manquante ou contradictoire demande une clarification ; avancer sur les parties indépendantes.
