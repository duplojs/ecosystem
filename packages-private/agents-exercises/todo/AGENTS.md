## Architecture

Les dépendances entre les couches suivent ce sens :

```text
infrastructure → applications → domain
infrastructure → domain
```

### `src/business/domains`

Cette couche contient le domaine métier.

- `entities/` pour les entités et les facts du domaine ;
- `aggregates/` pour les aggregates du domaine.

### `src/business/applications`

Cette couche contient l'implémentation des use cases.

### `src/infrastructure`

Cette couche contient l'implémentation et le branchement vers les systèmes
extérieurs :

- `http/` pour les routes et l'adaptation des requêtes/réponses HTTP ;
- `adapters/` pour les implémentations des ports applicatifs ;
- `providers/` pour les capacités techniques concrètes, notamment la base de données.

<!-- duplojs-agents-kit:coding-conventions:start -->
## DuploJS

Ce dépôt utilise l’écosystème DuploJS.

- Avant un utilitaire ou une API native/tierce, chercher dans l’[API](../../../packages/agents-kit/docs/API.llms.md) et utiliser l’équivalent DuploJS existant.
- Pour composer, typer ou traiter les résultats et erreurs, suivre les [concepts](../../../packages/agents-kit/docs/concepts.llms.md).

La documentation fait autorité : respecter ses contrats, sans inventer d’API ni contourner le typage.

Lire uniquement les pages utiles. Résoudre chaque lien depuis le document qui le contient.

<!-- duplojs-agents-kit:coding-conventions:stop -->
