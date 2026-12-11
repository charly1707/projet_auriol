import { useState } from "react";
import WelcomePage from "./pages/WelcomePage";
import AuthPage from "./pages/AuthPage";
import TodosPage from "./pages/TodosPage";

// Cette fonction lit l'utilisateur sauvegardé dans le navigateur (s'il y en a un)
function getSavedUser() {
  try {
    // On récupère la valeur "toodo_user" dans le localStorage
    const raw = localStorage.getItem("toodo_user");
    // Si rien n'est sauvegardé, on renvoie null
    if (!raw) return null;
    // Sinon on transforme le texte JSON en objet JavaScript
    return JSON.parse(raw);
  } catch {
    // Si les données sont cassées, on renvoie null
    return null;
  }
}

export default function App() {
  // On récupère l'utilisateur déjà connecté (si présent)
  const savedUser = getSavedUser();
  // "page" indique quelle page afficher : welcome / auth / todos
  const [page, setPage] = useState(savedUser ? "todos" : "welcome");
  // "user" contient les infos de l'utilisateur connecté
  const [user, setUser] = useState(savedUser);

  // Quand l'utilisateur clique sur "Commencer"
  function handleStart() {
    setPage("auth");
  }

  // Quand l'utilisateur revient à l'accueil
  function handleBackToWelcome() {
    setPage("welcome");
  }

  // Quand la connexion/inscription réussit
  function handleAuthSuccess(userData) {
    setUser(userData);
    setPage("todos");
  }

  // Quand l'utilisateur se déconnecte
  function handleLogout() {
    localStorage.removeItem("toodo_user");
    setUser(null);
    setPage("welcome");
  }

  // On affiche la bonne page selon la valeur de "page"
  if (page === "welcome") {
    return <WelcomePage onStart={handleStart} />;
  }

  if (page === "auth") {
    return <AuthPage onAuthSuccess={handleAuthSuccess} onBack={handleBackToWelcome} />;
  }

  return <TodosPage userName={user?.name} onLogout={handleLogout} />;
}
