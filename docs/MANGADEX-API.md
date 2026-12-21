# MangaDex proxy for Novelverse

Novelverse reste gratuit et sans publicité. Ce serveur Node sert le build web et relaie les requêtes MangaDex, ajoute un cache mémoire et un plafond local par IP. Aucune clé API n'est nécessaire.

Déploiement Railway : build command `npm run build`, start command `npm start`. La variable PORT est fournie automatiquement.

Routes : `/api/health`, `/api/mangadex/manga`, `/api/mangadex/manga/:id/feed`, `/api/mangadex/chapter/:id`, `/api/mangadex/chapter/:id/pages`, `/api/mangadex/image?url=...`.

MangaDex exige d'être crédité, ainsi que les groupes de scanlation si la lecture de chapitres est proposée, et leurs demandes de retrait doivent être respectées. La politique interdit les publicités et services payants sur les apps/sites utilisant son API.