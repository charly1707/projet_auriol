// On importe mongoose, la bibliothèque qui permet de parler à MongoDB
const mongoose = require("mongoose"); // On charge mongoose dans une constante pour l'utiliser dans ce fichier

// On crée une fonction asynchrone qui va connecter l'application à MongoDB
const connectDB = async () => { // "async" permet d'utiliser "await" pour attendre la connexion
  // On utilise try/catch pour gérer les erreurs proprement
  try { // On essaie d'exécuter le code de connexion
    // On récupère l'adresse MongoDB (supporte MONGO_URI ou MONGODB_URI pour Atlas)
    const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI; // On lit la bonne variable d'environnement
    // On vérifie que l'adresse MongoDB est bien définie
    if (!mongoUri) { // Si aucune adresse n'est trouvée
      // On lève une erreur claire pour indiquer le problème de configuration
      throw new Error("MONGO_URI manquant dans le fichier .env"); // Message d'erreur explicite
    } // Fin de la vérification
    // On se connecte à MongoDB en utilisant l'adresse récupérée
    const connexion = await mongoose.connect(mongoUri); // On attend que MongoDB réponde
    // On affiche un message de succès avec le nom de l'hôte (serveur MongoDB)
    console.log(`MongoDB connecté : ${connexion.connection.host}`); // Confirmation dans la console
  } catch (erreur) { // Si quelque chose se passe mal, on arrive ici
    // Si la connexion échoue, on affiche l'erreur dans la console
    console.error("Erreur de connexion à MongoDB :", erreur.message); // On montre la raison de l'erreur
    // On affiche un conseil pour aider l'utilisateur à résoudre le problème
    console.error("Vérifie ton MONGO_URI dans .env et l'accès réseau Atlas (IP autorisée)."); // Message d'aide simple
  } // Fin du bloc try/catch
}; // Fin de la fonction connectDB

// On exporte la fonction pour pouvoir l'utiliser dans server.js
module.exports = connectDB; // Rend la fonction accessible depuis les autres fichiers
