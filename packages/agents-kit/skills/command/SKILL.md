---
name: duplojs-command
description: "Créer ou modifier une CLI typée avec DuploJS."
---

# Commandes DuploJS

## Trouver les concepts

La documentation de `@duplojs/agents-kit` fait autorité. Les chemins `docs/` ci-dessous partent du package installé, même si ce skill est copié. Le setup indique son routeur dans `AGENTS.md` ou `CLAUDE.md`. À défaut :

```sh
node --input-type=module -e 'import { fileURLToPath } from "node:url"; console.log(fileURLToPath(import.meta.resolve("@duplojs/agents-kit/docs/concepts.llms.md")))'
```

Lire uniquement les ressources correspondant à la tâche. Pour un sujet absent du tableau, chercher dans `docs/concepts.llms.md` ou `docs/API.llms.md`, puis ouvrir la page choisie.

## Construire la commande

Retrouver la commande existante, ses entrées et son traitement applicatif. Lire la ressource correspondant à la construction nécessaire, réutiliser ses schémas puis raccorder le callback.

| Besoin | Ressource à lire |
| --- | --- |
| Exécuter une racine simple avec `exec` | `docs/concepts/02-server/40-command/10-use.ts` |
| Ajouter une sous-commande avec `create` | `docs/concepts/02-server/40-command/20-sub-command.ts` |
| Décoder les arguments/options en types métier | `docs/concepts/02-server/40-command/30-inputs.ts` |
| Argument facultatif, liste bornée ou valeur de repli | `docs/concepts/02-server/40-command/60-optional-inputs.ts` |
| Assembler l'arbre, l'aide et les codes de sortie | `docs/concepts/02-server/40-command/40-execution.ts` |
| Lire seulement les options d'un script avec `execOptions` | `docs/concepts/02-server/40-command/50-options-only.ts` |
| Appeler un use case depuis la CLI | `docs/concepts/05-type-driven-design/04-infrastructure/10-implementation.md` |

Pour préciser une option d'API, consulter `docs/API/020-server/40-command/index.llms.md`. Pour une I/O ou l'environnement appelé par la commande, suivre les concepts serveur du routeur.

Vérifier le typage, l'aide, un appel valide, une entrée invalide, une entrée obligatoire absente et le code de sortie. Pour un arbre, exercer le chemin complet de la sous-commande avec des opérations sans effet ou des dépendances de test.
