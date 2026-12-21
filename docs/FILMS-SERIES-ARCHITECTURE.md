# Films et séries — architecture Novelverse

## Objectif
Ajouter un espace Films & Séries à Novelverse, avec une expérience de découverte proche des bonnes fonctions de MoviesHub, tout en conservant l'identité et les règles de Novelverse : application gratuite, sans publicité et sans abonnement.

## Expérience utilisateur prévue
- Accueil Films & Séries avec grande bannière, nouveautés, tendances et rangées par genre.
- Catalogue filtrable : Films, Séries, genres, année, langue audio et sous-titres.
- Recherche par titre.
- Fiche d'un film : affiche, synopsis, année, durée, genres, langues disponibles et bouton de lecture/téléchargement si un média autorisé est disponible.
- Fiche d'une série : saisons, épisodes, synopsis, durée et état vu/non vu.
- Lecteur vidéo avec reprise de lecture, progression sauvegardée, sélection audio/sous-titres lorsqu'ils existent.
- Bibliothèque personnelle : favoris, historique, progression et téléchargements hors ligne.
- Interface d'administration pour ajouter un titre, renseigner ses métadonnées et associer un fichier vidéo ou des épisodes.

## Architecture proposée
Séparer strictement trois choses :
1. **Métadonnées** : titres, affiches, synopsis, genres, dates, durée, saisons et épisodes. Un fournisseur de métadonnées pourra être branché plus tard ; les clés API restent côté serveur.
2. **Droits et sources média** : chaque vidéo doit provenir d'un fichier fourni par l'administrateur ou d'un fournisseur autorisé. Une fiche de catalogue seule ne donne pas le droit de diffuser un film.
3. **Compte et progression** : favoris, historique, reprise et téléchargements liés au compte Novelverse.

Le client appelle un contrat backend sous `/api/media`, préparé dans `src/services/media.js`. Les routes ne sont pas encore implémentées et l'interface Films & Séries ne doit pas afficher de faux catalogue avant qu'une source réelle soit configurée.

## Contrat API prévu
- `GET /api/media/catalog?type=movie|series&genre=&q=&page=`
- `GET /api/media/titles/:id`
- `GET /api/media/titles/:id/seasons`
- `GET /api/media/titles/:id/seasons/:season/episodes`
- `GET /api/media/titles/:id/playback`
- `PUT /api/media/progress/:id`
- `GET /api/media/me/favorites`
- `PUT|DELETE /api/media/me/favorites/:id`
- `GET /api/media/me/downloads`

## Sécurité et stockage
- Ne jamais exposer une clé fournisseur ou une clé de stockage dans le frontend.
- Protéger l'administration et les opérations d'ajout de médias par authentification et autorisation serveur.
- Utiliser des URLs temporaires/signées pour les médias privés ; ne pas rendre les fichiers vidéo publiquement listables.
- Vérifier les droits de diffusion avant d'activer lecture ou téléchargement.
- Prévoir quotas, limites de taille, reprise de transfert et suppression des médias.
- Ne pas stocker de gros fichiers vidéo dans Firestore.

## Ordre de réalisation
1. Choisir le fournisseur de métadonnées et configurer sa clé côté serveur.
2. Construire le catalogue et les fiches Films/Séries avec vraies données.
3. Mettre en place l'administration et le stockage des médias autorisés.
4. Ajouter lecteur, progression et reprise.
5. Ajouter téléchargements Android hors ligne, contrôle d'accès et tests sur appareil.
6. Ajouter langues audio et sous-titres selon les pistes réellement disponibles.

## État
Préparation technique uniquement : contrat frontend et spécification créés. Aucun catalogue de films, source vidéo, lecteur, téléchargement vidéo ou backend Films/Séries n'est encore actif.
