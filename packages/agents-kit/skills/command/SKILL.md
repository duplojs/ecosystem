---
name: duplojs-command
description: "Créer ou modifier une CLI typée avec DuploJS."
---

# Commandes DuploJS

## Trouver les concepts

Appliquer la démarche du skill et lire les ressources indiquées lorsque leur condition est rencontrée. Pour rechercher un concept ou un mécanisme non couvert, consulter `docs/concepts.llms.md` du package `@duplojs/agents-kit`.

Le setup indique ce chemin dans `AGENTS.md` ou `CLAUDE.md`, relativement à leur dossier. Les chemins `docs/` partent du package installé, même avec `--copy`. Les références du skill partent de son dossier ; les liens d'un document se résolvent depuis ce document.

Si le chemin du routeur manque, le retrouver depuis le projet consommateur :

```sh
node --input-type=module -e 'import { fileURLToPath } from "node:url"; console.log(fileURLToPath(import.meta.resolve("@duplojs/agents-kit/docs/concepts.llms.md")))'
```

## Références

| Besoin | Ressource à lire |
| --- | --- |
| Exécuter une racine simple avec `exec` | `docs/concepts/02-server/40-command/10-use.ts` |
| Ajouter une sous-commande avec `create` | `docs/concepts/02-server/40-command/20-sub-command.ts` |
| Décoder les arguments/options en types métier | `docs/concepts/02-server/40-command/30-inputs.ts` |
| Argument facultatif, liste bornée ou valeur de repli | `docs/concepts/02-server/40-command/60-optional-inputs.ts` |
| Assembler l'arbre, l'aide et les codes de sortie | `docs/concepts/02-server/40-command/40-execution.ts` |
| Lire seulement les options d'un script avec `execOptions` | `docs/concepts/02-server/40-command/50-options-only.ts` |
| Appeler un use case depuis la CLI | `docs/concepts/05-type-driven-design/04-infrastructure/10-implementation.md` |

## Construire la commande

Retrouver la commande existante, ses entrées et son traitement applicatif. Lire la ressource correspondant à la construction nécessaire, réutiliser ses schémas puis raccorder le callback.

Pour préciser une option d'API, consulter `docs/API/020-server/40-command/index.llms.md`. Pour une I/O ou l'environnement appelé par la commande, suivre les concepts serveur du routeur.

Vérifier le typage, l'aide, un appel valide, une entrée invalide, une entrée obligatoire absente et le code de sortie. Pour un arbre, exercer le chemin complet de la sous-commande avec des opérations sans effet ou des dépendances de test.
