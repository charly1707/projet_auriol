# Explication simple du backend (Toodo)

Ce document explique le backend de la todo list avec des mots simples, comme si on découvrait le projet pour la première fois.

## 1. À quoi sert le backend ?

Le **frontend** (la partie React que l'on voit à l'écran) affiche les tâches et les boutons.
Le **backend** (la partie Node.js) est comme un **serveur** qui reçoit les demandes du frontend, parle à la base de données MongoDB, puis renvoie une réponse.

Exemple simple :
- Tu cliques sur "Ajouter" dans le frontend.
- Le frontend envoie la nouvelle tâche au backend.
- Le backend enregistre la tâche dans MongoDB.
- Le backend répond : "C'est bon, la tâche est créée".
- Le frontend affiche la nouvelle tâche.

## 2. Les outils utilisés

- **Node.js** : permet d'exécuter du JavaScript côté serveur.
- **Express** : framework qui simplifie la création d'un serveur web (routes, requêtes, réponses).
- **MongoDB** : base de données qui stocke les tâches.
- **Mongoose** : bibliothèque qui aide Node.js à communiquer avec MongoDB facilement.
- **CORS** : autorise le frontend (sur un autre port) à appeler le backend.
- **dotenv** : permet de lire les réglages secrets/config dans un fichier `.env`.

## 3. Structure du dossier `backend/`

```text
backend/
  .env                  -> Les réglages (port, adresse MongoDB)
  .env.example          -> Exemple de .env à copier
  package.json          -> Liste des dépendances et commandes
  server.js             -> Point d'entrée du serveur (démarre tout)
  config/
    db.js               -> Connexion à MongoDB
  models/
    Todo.js             -> Forme d'une tâche dans la base
  controllers/
    todoController.js   -> La logique (quoi faire quand on reçoit une demande)
  routes/
    todoRoutes.js       -> Les URLs de l'API (les chemins)
```

### Pourquoi on sépare en plusieurs dossiers ?
Pour que le code soit **clair** et **facile à maintenir** :
- `routes` = "quelle URL fait quoi"
- `controllers` = "la logique métier"
- `models` = "la forme des données"
- `config` = "la configuration (connexion DB)"

C'est comme ranger une cuisine : les casseroles, les ingrédients et les recettes ne sont pas mélangés au même endroit.

## 4. Le rôle de chaque fichier

### `server.js` (le chef d'orchestre)
C'est le fichier qui démarre le serveur. Il :
1. charge les variables du `.env`
2. se connecte à MongoDB
3. crée l'application Express
4. active CORS et la lecture du JSON
5. branche les routes `/api/todos`
6. lance le serveur sur un port (5000)

### `config/db.js` (la prise électrique vers MongoDB)
Ce fichier contient une fonction `connectDB()` qui se connecte à MongoDB avec l'adresse `MONGO_URI`.
Si ça échoue, on affiche l'erreur et on arrête le serveur (car sans base de données, l'app ne peut pas marcher).

### `models/Todo.js` (le plan d'une tâche)
On définit à quoi ressemble une tâche :
- `title` (String, obligatoire) : le texte de la tâche
- `completed` (Boolean, par défaut `false`) : terminée ou pas
- `timestamps: true` : ajoute automatiquement `createdAt` et `updatedAt`

C'est comme un formulaire type : chaque tâche doit respecter cette forme.

### `controllers/todoController.js` (le cerveau)
C'est ici qu'on écrit ce que le serveur doit faire concrètement.

- `getTodos` : récupère toutes les tâches (les plus récentes d'abord)
- `createTodo` : vérifie le titre puis crée une nouvelle tâche
- `updateTodo` : modifie une tâche (titre et/ou statut terminé)
- `deleteTodo` : supprime une tâche

Chaque fonction utilise `try/catch` pour gérer les erreurs proprement et renvoyer un message clair.

### `routes/todoRoutes.js` (la carte des chemins)
Ce fichier relie les URLs aux fonctions du contrôleur :

- `GET /api/todos` -> `getTodos`
- `POST /api/todos` -> `createTodo`
- `PUT /api/todos/:id` -> `updateTodo`
- `DELETE /api/todos/:id` -> `deleteTodo`

## 5. C'est quoi une API (simplement) ?

Une **API** est un point de contact entre le frontend et le backend.
Le frontend envoie une **requête** (une demande) à une URL, et le backend renvoie une **réponse** (souvent en JSON).

On utilise des "verbes" HTTP pour dire ce qu'on veut faire :
- **GET** = lire / récupérer
- **POST** = créer
- **PUT** = modifier
- **DELETE** = supprimer

## 6. Exemple concret : ajouter une tâche

1. L'utilisateur tape "Acheter du pain" et clique sur "Ajouter".
2. Le frontend envoie une requête `POST` à `http://localhost:5000/api/todos` avec :
   ```json
   { "title": "Acheter du pain" }
   ```
3. La route `POST /` dans `todoRoutes.js` appelle `createTodo`.
4. `createTodo` vérifie que le titre n'est pas vide.
5. `createTodo` demande à Mongoose de créer la tâche dans MongoDB.
6. MongoDB enregistre la tâche.
7. Le backend renvoie la tâche créée (avec son `_id`, `completed`, `createdAt`...).
8. Le frontend l'ajoute en haut de la liste.

## 7. Comment lancer le backend

### Prérequis
- Node.js installé
- MongoDB installé et lancé en local (ou une URI MongoDB Atlas)

### Étapes
1. Ouvrir un terminal dans le dossier `backend`
2. Installer les dépendances :
   ```bash
   npm install
   ```
3. Vérifier le fichier `.env` (l'adresse MongoDB et le port)
4. Lancer le serveur :
   ```bash
   npm run dev
   ```
   (ou `npm start`)
5. Le serveur affiche : `Serveur démarré sur http://localhost:5000`

Tu peux tester dans le navigateur : `http://localhost:5000` -> tu verras un message de bienvenue.

## 8. Comment le frontend parle au backend

Dans le frontend (`src/api.js`), on a une constante :
`const API_URL = "http://localhost:5000/api/todos";`

Chaque fonction (fetchTodos, createTodo, updateTodo, deleteTodo) utilise `fetch(...)` pour appeler cette URL.
C'est tout : le frontend envoie des requêtes HTTP, le backend répond en JSON.

## 9. Les erreurs (pourquoi on utilise try/catch)

Le code peut échouer (MongoDB éteint, id invalide, titre vide...).
Le `try/catch` permet de :
- essayer l'action (`try`)
- attraper l'erreur si ça plante (`catch`)
- renvoyer un message propre au frontend au lieu de faire planter le serveur

C'est comme mettre un filet de sécurité.

## 10. Résumé en une phrase

Le backend est un **serveur Node/Express** qui reçoit des demandes du frontend, lit/écrit les tâches dans **MongoDB** via **Mongoose**, puis renvoie une réponse JSON. 
