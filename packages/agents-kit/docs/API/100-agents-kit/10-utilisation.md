# Utiliser AgentKit

Installer les skills, configurer les instructions du projet et parcourir la documentation destinée aux agents.

---

Depuis le répertoire du projet, installer le package puis préparer les instructions et les skills :

```sh
pnpm add -D @duplojs/agents-kit
pnpm exec duplojs-agents-kit setup
pnpm exec duplojs-agents-kit skills install
```

`setup` crée ou met à jour le bloc de conventions DuploJS dans `AGENTS.md`, sans modifier le reste du fichier. L'option `--type claude` cible `CLAUDE.md`.

`skills install` installe tous les skills disponibles. Pour en installer un seul, ajouter son nom, par exemple `skills install http-server`. Les skills couvrent les fondamentaux, la modélisation, le serveur, HTTP, les commandes et les tests.

Par défaut, les skills sont liés dans `.agents/skills`. L'option `--type codex` cible `.codex/skills` et `--type claude` cible `.claude/skills`. L'option `--copy` copie les skills au lieu de créer des liens. L'installation remplace la destination de chaque skill sélectionné.

```sh
pnpm exec duplojs-agents-kit skills install http-server --type codex
pnpm exec duplojs-agents-kit skills update --type codex
```

`skills update` met à jour les skills DuploJS déjà installés dans le dossier choisi, en conservant leur mode d'installation. Il n'installe pas les skills absents.

La documentation est incluse dans le package : le [routeur des concepts](../../concepts.llms.md) aide à trouver les mécanismes, leurs garanties et leur composition dans des exemples typés, le [sommaire API](../../API.llms.md) mène aux packages et aux références de leurs domaines. Résoudre chaque lien relativement au fichier qui le contient.
