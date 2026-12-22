### Providers : fournir les capacités techniques

Organiser l'accès aux services tiers et l'initialisation des ressources techniques utilisées par l'infrastructure.

---

Le dossier `infrastructure/providers/` fournit l'accès aux services tiers : fonctions d'appel aux API, initialisation de clients ou de connexions, adaptation technique d'un service. Il peut aussi initialiser un stockage en mémoire. Il centralise cette préparation pour éviter de la répéter dans les adaptateurs des ports.

Le Provider prépare les capacités techniques, sans décision métier. L'[adaptateur du port](./10-implementation.md#implémenter-les-garanties-des-ports) les utilise pour réaliser le contrat applicatif : convertir les données et les résultats, établir les garanties promises. Le domaine et l'application ne dépendent pas des Providers.

Dans la fixture, le [Provider de stockage](../fixtures/infrastructure/providers/database.ts) initialise un conteneur partagé d'entités clients en mémoire. L'[index barrel](../fixtures/infrastructure/providers/index.ts) l'exporte ; l'[adaptateur des clients](../fixtures/infrastructure/adapters/client.ts) l'importe pour lire et sauvegarder les entités. Les données disparaissent à l'arrêt du processus.
