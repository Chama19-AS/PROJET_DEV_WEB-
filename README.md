## Nos GitHub :
    Koffi Abalo : 
emmanuelIT1105
    Neil Datse :
        NEIL-blue
    ADAM MOHAMED Chama Assalama :
        Chama19-AS
## 1. Technologies utilisées

Frontend
- React
- Vite
- JavaScript
- CSS

Backend
- Node.js
- Express.js
- Sequelize

Base de données
- PostgreSQL

Conteneurisation
- Docker
- Docker Compose

## 2. Prérequis

Avant de lancer le projet, il faut disposer de :

- Git
- Docker et Docker Compose
- Node.js et npm (uniquement pour un lancement sans Docker)

## 3. Récupération du projet

Cloner le dépôt Git :

```bash
git clone URL_DU_DEPOT
```

Accéder au dossier du projet :

```bash
cd PROJET_DEV_WEB-
```

Remplacer `URL_DU_DEPOT` par l'adresse du dépôt GitHub du projet.

## 4. Configuration des variables d'environnement

Le projet nécessite des variables d'environnement pour configurer la connexion à la base de données et la sécurité de l'application.

À la racine du projet

Créer un fichier `.env` contenant :

```env
DB_PASSWORD=votre_mot_de_passe_postgres
```

Dans le dossier backend

Créer un fichier `backend/.env` contenant notamment :

```env
PORT=3000
JWT_SECRET=votre_cle_secrete
DATABASE_URL=postgres://eventify_user:votre_mot_de_passe_postgres@localhost:5433/eventify
DATABASE_TEST_URL=postgres://eventify_user:votre_mot_de_passe_postgres@localhost:5433/eventify_test
```

Remplacer les valeurs d'exemple par vos propres valeurs.

La variable `DB_PASSWORD` doit être identique dans le fichier `.env` à la racine et dans les URL de connexion du backend.

Ne jamais publier les véritables mots de passe ou clés secrètes sur GitHub.

## 5. Lancement du projet avec Docker (méthode recommandée)

Depuis la racine du projet, exécuter :

```bash
docker compose up --build
```

Cette commande permet de construire et démarrer les trois services :

- Database : conteneur PostgreSQL.
- Backend : serveur Node.js / Express.
- Frontend : application React / Vite.

Docker Compose démarre automatiquement la base de données avant le backend grâce à la vérification de disponibilité de PostgreSQL.

Accès à l'application

Une fois les conteneurs démarrés :

| Service | Adresse |
|---|---|
| Application frontend | http://localhost:5173 |
| API backend | http://localhost:3000 |
| API des catégories | http://localhost:3000/categories |
| Base de données PostgreSQL | localhost:5433 |

Arrêter le projet

Pour arrêter les conteneurs :

```bash
docker compose down
```

Les données de la base PostgreSQL