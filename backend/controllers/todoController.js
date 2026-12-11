// On importe le modèle Todo pour interagir avec la collection "todos" dans MongoDB
const Todo = require("../models/Todo"); // On charge le modèle Todo

// @desc    Récupérer toutes les tâches
// @route   GET /api/todos
const getTodos = async (req, res) => { // Fonction appelée quand le frontend demande la liste
  // On utilise try/catch pour capturer les erreurs éventuelles
  try { // On essaie de récupérer les tâches
    // On cherche toutes les tâches et on les trie de la plus récente à la plus ancienne
    const todos = await Todo.find().sort({ createdAt: -1 }); // find() récupère tout, sort() trie
    // On renvoie la liste des tâches avec le code HTTP 200 (OK)
    res.status(200).json(todos); // On envoie les tâches au frontend en JSON
  } catch (erreur) { // Si une erreur arrive pendant la recherche
    // En cas de problème serveur, on renvoie un code 500 avec un message clair
    res.status(500).json({ message: "Erreur lors de la récupération des tâches" }); // Réponse d'erreur
  } // Fin du try/catch
}; // Fin de getTodos

// @desc    Créer une nouvelle tâche
// @route   POST /api/todos
const createTodo = async (req, res) => { // Fonction appelée quand le frontend veut créer une tâche
  // On récupère le titre envoyé par le frontend dans le corps de la requête
  const { title } = req.body; // req.body contient les données envoyées en JSON

  // On vérifie que le titre existe et n'est pas juste des espaces
  if (!title || !title.trim()) { // Si le titre est absent ou vide après nettoyage
    // Si le titre est manquant, on renvoie une erreur 400 (mauvaise requête)
    return res.status(400).json({ message: "Le titre est obligatoire" }); // On stoppe ici avec un message
  } // Fin de la vérification du titre

  // On utilise try/catch pour gérer les erreurs de création
  try { // On essaie de créer la tâche
    // On crée une nouvelle tâche dans la base de données
    const nouvelleTache = await Todo.create({ title: title.trim() }); // On enregistre en base
    // On renvoie la tâche créée avec le code HTTP 201 (créé)
    res.status(201).json(nouvelleTache); // On renvoie la tâche nouvellement créée
  } catch (erreur) { // Si la création échoue
    // En cas d'erreur, on renvoie un message simple au frontend
    res.status(500).json({ message: "Erreur lors de la création de la tâche" }); // Réponse d'erreur
  } // Fin du try/catch
}; // Fin de createTodo

// @desc    Mettre à jour une tâche (titre ou statut terminé)
// @route   PUT /api/todos/:id
const updateTodo = async (req, res) => { // Fonction appelée pour modifier une tâche
  // On récupère l'identifiant de la tâche depuis l'URL (ex: /api/todos/123)
  const { id } = req.params; // req.params contient les valeurs dans l'URL
  // On récupère les champs à modifier depuis le corps de la requête
  const { title, completed } = req.body; // On lit les nouvelles valeurs envoyées

  // On prépare un objet qui contiendra uniquement les champs à mettre à jour
  const champsAMettreAJour = {}; // Objet vide au départ

  // Si un titre est fourni, on le nettoie et on l'ajoute aux champs à modifier
  if (title !== undefined) { // On vérifie si le frontend a envoyé un titre
    // On vérifie que le nouveau titre n'est pas vide
    if (!title.trim()) { // Si le titre est vide après nettoyage
      // Si le titre est vide, on refuse la mise à jour
      return res.status(400).json({ message: "Le titre ne peut pas être vide" }); // On bloque la mise à jour
    } // Fin de la vérification du titre vide
    // On enregistre le titre nettoyé
    champsAMettreAJour.title = title.trim(); // On ajoute le titre à l'objet de mise à jour
  } // Fin du bloc title

  // Si le statut "completed" est fourni, on l'ajoute aux champs à modifier
  if (completed !== undefined) { // On vérifie si le frontend a envoyé completed
    // On enregistre la nouvelle valeur (true ou false)
    champsAMettreAJour.completed = completed; // On ajoute le statut à l'objet de mise à jour
  } // Fin du bloc completed

  // On utilise try/catch pour gérer les erreurs de mise à jour
  try { // On essaie de mettre à jour la tâche
    // On cherche la tâche par son id et on applique les modifications
    const tacheMiseAJour = await Todo.findByIdAndUpdate( // Met à jour un document par son _id
      id, // L'id de la tâche à modifier
      champsAMettreAJour, // Les nouvelles valeurs
      { new: true, runValidators: true } // Options: renvoyer la version à jour et vérifier les règles
    ); // Fin de findByIdAndUpdate

    // Si aucune tâche n'est trouvée avec cet id, on renvoie une erreur 404
    if (!tacheMiseAJour) { // null signifie "pas trouvé"
      return res.status(404).json({ message: "Tâche introuvable" }); // Réponse 404
    } // Fin du test "tâche introuvable"

    // On renvoie la tâche mise à jour au frontend
    res.status(200).json(tacheMiseAJour); // On renvoie la tâche modifiée
  } catch (erreur) { // Si une erreur survient (id invalide, etc.)
    // Si l'id n'est pas valide ou autre erreur, on renvoie un message d'erreur
    res.status(500).json({ message: "Erreur lors de la mise à jour de la tâche" }); // Réponse d'erreur
  } // Fin du try/catch
}; // Fin de updateTodo

// @desc    Supprimer une tâche
// @route   DELETE /api/todos/:id
const deleteTodo = async (req, res) => { // Fonction appelée pour supprimer une tâche
  // On récupère l'identifiant de la tâche à supprimer depuis l'URL
  const { id } = req.params; // On lit l'id dans l'URL

  // On utilise try/catch pour gérer les erreurs de suppression
  try { // On essaie de supprimer
    // On demande à MongoDB de supprimer la tâche qui correspond à cet id
    const tacheSupprimee = await Todo.findByIdAndDelete(id); // Supprime le document trouvé

    // Si aucune tâche n'a été trouvée, on renvoie une erreur 404
    if (!tacheSupprimee) { // null = aucune tâche avec cet id
      return res.status(404).json({ message: "Tâche introuvable" }); // Réponse 404
    } // Fin du test "tâche introuvable"

    // On renvoie un message de confirmation avec l'id de la tâche supprimée
    res.status(200).json({ message: "Tâche supprimée avec succès", id }); // Confirmation de suppression
  } catch (erreur) { // Si une erreur survient
    // En cas d'erreur (id invalide, problème serveur...), on renvoie un code 500
    res.status(500).json({ message: "Erreur lors de la suppression de la tâche" }); // Réponse d'erreur
  } // Fin du try/catch
}; // Fin de deleteTodo

// On exporte toutes les fonctions pour les utiliser dans le fichier des routes
module.exports = { // On exporte un objet qui contient les 4 fonctions
  getTodos, // Export de la fonction de lecture
  createTodo, // Export de la fonction de création
  updateTodo, // Export de la fonction de mise à jour
  deleteTodo, // Export de la fonction de suppression
}; // Fin de l'export
