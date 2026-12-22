---
name: duplojs-server
description: "Manipuler fichiers, chemins, environnement et processus avec DuploJS."
---

# Interactions serveur DuploJS

## Trouver les concepts

La documentation de `@duplojs/agents-kit` fait autorité. Les chemins `docs/` ci-dessous partent du package installé, même si ce skill est copié. Le setup indique son routeur dans `AGENTS.md` ou `CLAUDE.md`. À défaut :

```sh
node --input-type=module -e 'import { fileURLToPath } from "node:url"; console.log(fileURLToPath(import.meta.resolve("@duplojs/agents-kit/docs/concepts.llms.md")))'
```

Lire uniquement les ressources correspondant à la tâche. Pour un sujet absent du tableau, chercher dans `docs/concepts.llms.md` ou `docs/API.llms.md`, puis ouvrir la page choisie.

## Choisir la capacité serveur

Rechercher l'opération publique de `@duplojs/server` avant une API propre au runtime. Lire le contrat de l'I/O concernée et reprendre les garanties du projet.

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

Pour une signature ou une option, choisir le domaine dans `docs/API/020-server/10-file/index.llms.md`, `docs/API/020-server/20-common/index.llms.md` ou `docs/API/020-server/30-dataStructure/index.llms.md`.

Vérifier le typage et les branches d'I/O concernées ; réserver les I/O réelles aux tests d'intégration avec ressources temporaires.
