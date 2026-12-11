// On importe mongoose pour définir la structure des données
const mongoose = require("mongoose"); // On charge mongoose dans ce fichier

// On définit le schéma (la forme) d'une tâche dans la base de données
const todoSchema = new mongoose.Schema( // On crée un nouveau schéma Mongoose
  { // Début de la définition des champs
    // Le champ "title" contient le texte de la tâche
    title: { // Début de la configuration du champ title
      // Le titre est une chaîne de caractères
      type: String, // Le type attendu est du texte
      // Le titre est obligatoire : on ne peut pas créer une tâche vide
      required: [true, "Le titre est obligatoire"], // Message d'erreur si le titre manque
      // On enlève les espaces inutiles au début et à la fin
      trim: true, // Nettoie automatiquement le texte
    }, // Fin du champ title
    // Le champ "completed" indique si la tâche est terminée ou non
    completed: { // Début de la configuration du champ completed
      // C'est un booléen : true (vrai) ou false (faux)
      type: Boolean, // Le type attendu est un booléen
      // Par défaut, une nouvelle tâche n'est pas terminée
      default: false, // Valeur par défaut si non fournie
    }, // Fin du champ completed
  }, // Fin de la définition des champs
  { // Début des options du schéma
    // Cette option ajoute automatiquement les champs createdAt et updatedAt
    timestamps: true, // Active les dates automatiques
  } // Fin des options du schéma
); // Fin de la création du schéma

// On crée le modèle "Todo" à partir du schéma pour pouvoir lire/écrire dans MongoDB
const Todo = mongoose.model("Todo", todoSchema); // "Todo" sera le nom de la collection (todos)

// On exporte le modèle pour l'utiliser dans le contrôleur
module.exports = Todo; // Rend le modèle accessible aux autres fichiers
