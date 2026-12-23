---
name: duplojs-server
description: "Manipuler fichiers, chemins, environnement et processus avec DuploJS."
---

# Interactions serveur DuploJS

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
| Lire/écrire des ressources, choisir une référence ou une inspection | `docs/concepts/02-server/10-file/10-manipulation.ts` |
| Valider et composer un chemin | `docs/concepts/02-server/10-file/20-path.ts` |
| Séquencer des I/O, traiter une absence ou conserver la cause | `docs/concepts/02-server/10-file/30-results.ts` |
| Décoder/valider un fichier ou un dossier dans un contrat | `docs/concepts/02-server/10-file/40-structures.ts` |
| Charger et valider les variables d'environnement | `docs/concepts/02-server/30-environment/20-variable.ts` |
| Dossier du module, dossier de travail, arguments ou fin du processus | `docs/concepts/02-server/30-environment/30-process.ts` |
| Choisir une abstraction ou un connecteur de plateforme | `docs/concepts/02-server/30-environment/10-platform.ts` |
| Remplacer les capacités dans un test | `docs/concepts/04-tests/01-unit/20-server-mocking.ts` |

## Choisir la capacité serveur

Rechercher l'opération publique de `@duplojs/server` avant une API propre au runtime. Lire le contrat de l'I/O concernée et reprendre les garanties du projet.

Pour une signature ou une option, choisir le domaine dans `docs/API/020-server/10-file/index.llms.md`, `docs/API/020-server/20-common/index.llms.md` ou `docs/API/020-server/30-dataStructure/index.llms.md`.

Vérifier le typage et les branches d'I/O concernées ; réserver les I/O réelles aux tests d'intégration avec ressources temporaires.
