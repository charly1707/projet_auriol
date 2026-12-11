// On importe Express pour créer un routeur
const express = require("express"); // On charge Express dans ce fichier
// On importe les fonctions du contrôleur qui contiennent la logique métier
const { // On commence à déstructurer l'objet exporté par le contrôleur
  getTodos, // Fonction pour lire les tâches
  createTodo, // Fonction pour créer une tâche
  updateTodo, // Fonction pour modifier une tâche
  deleteTodo, // Fonction pour supprimer une tâche
} = require("../controllers/todoController"); // On récupère ces fonctions depuis le contrôleur

// On crée un routeur Express (un petit "mini serveur" dédié aux todos)
const router = express.Router(); // Le routeur va contenir nos routes /api/todos

// Quand quelqu'un fait GET /api/todos, on appelle la fonction getTodos
router.get("/", getTodos); // Route pour récupérer la liste des tâches
// Quand quelqu'un fait POST /api/todos, on appelle la fonction createTodo
router.post("/", createTodo); // Route pour créer une nouvelle tâche
// Quand quelqu'un fait PUT /api/todos/:id, on appelle la fonction updateTodo
router.put("/:id", updateTodo); // Route pour modifier une tâche existante (id dans l'URL)
// Quand quelqu'un fait DELETE /api/todos/:id, on appelle la fonction deleteTodo
router.delete("/:id", deleteTodo); // Route pour supprimer une tâche existante

// On exporte le routeur pour le brancher dans server.js
module.exports = router; // Rend le routeur disponible pour server.js
