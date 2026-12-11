// On importe la bibliothèque Express pour créer le serveur web facilement
const express = require("express"); // On charge Express dans ce fichier
// On importe CORS pour autoriser le frontend (autre port) à appeler notre API
const cors = require("cors"); // On charge le middleware CORS
// On importe dotenv pour lire les variables d'environnement depuis le fichier .env
const dotenv = require("dotenv"); // On charge dotenv pour gérer la configuration
// On importe la fonction qui se connecte à la base de données MongoDB
const connectDB = require("./config/db"); // On récupère notre fonction de connexion DB
// On importe les routes qui gèrent les actions sur les todos
const todoRoutes = require("./routes/todoRoutes"); // On récupère le routeur des todos
// On importe path pour construire des chemins de fichiers vers le frontend compilé
const path = require("path");

// On charge les variables définies dans le fichier .env dans process.env
dotenv.config(); // Après ça, process.env.PORT et process.env.MONGO_URI sont disponibles

// On appelle la fonction de connexion à MongoDB au démarrage du serveur
connectDB(); // Lance la connexion à la base de données

// On crée l'application Express (c'est notre serveur)
const app = express(); // "app" représente notre application web

// On active CORS pour accepter les requêtes venant du frontend
app.use(cors()); // Autorise les appels depuis un autre domaine/port (ex: React sur 5173)
// On dit à Express de comprendre le JSON envoyé dans le corps des requêtes
app.use(express.json()); // Permet de lire req.body quand le frontend envoie du JSON

// On crée une route simple pour vérifier que l'API fonctionne
app.get("/api", (req, res) => { // Endpoint de test de l'API (le frontend est servi sur /)
  // On renvoie un petit message en JSON pour confirmer que le serveur répond
  res.json({ message: "Bienvenue sur l'API Toodo" }); // Réponse simple de test
}); // Fin de la route GET /api

// On branche toutes les routes /api/todos sur notre routeur de todos
app.use("/api/todos", todoRoutes); // Toutes les routes todos commencent par /api/todos

// On sert les fichiers statiques du frontend compilé (dossier public)
const publicDir = path.join(__dirname, "public");
app.use(express.static(publicDir));

// Pour toute autre route, on renvoie index.html pour laisser React gérer le routage (SPA)
app.get("*", (req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

// On récupère le port depuis .env, sinon on utilise 5000 par défaut
const PORT = process.env.PORT || 5000; // Choisit le port du serveur

// On démarre le serveur et on écoute les requêtes sur le port choisi
app.listen(PORT, () => { // Lance le serveur
  // On affiche un message dans la console pour savoir que le serveur est lancé
  console.log(`Serveur démarré sur http://localhost:${PORT}`); // Message de confirmation
}); // Fin de app.listen
