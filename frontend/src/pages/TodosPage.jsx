import { useEffect, useMemo, useState } from "react";
import { createTodo, deleteTodo, fetchTodos, updateTodo } from "../api";

function formatDate(value) {
  return new Date(value).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
  });
}

export default function TodosPage({ userName, onLogout }) {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const data = await fetchTodos();
        setTodos(data);
        setError("");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filteredTodos = useMemo(() => {
    if (filter === "active") return todos.filter((t) => !t.completed);
    if (filter === "done") return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const remaining = todos.filter((t) => !t.completed).length;

  async function handleAdd(e) {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const newTodo = await createTodo(title);
      setTodos((prev) => [newTodo, ...prev]);
      setTitle("");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleToggle(todo) {
    try {
      const updated = await updateTodo(todo._id, { completed: !todo.completed });
      setTodos((prev) => prev.map((t) => (t._id === todo._id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  function startEdit(todo) {
    setEditingId(todo._id);
    setEditingTitle(todo.title);
  }

  async function saveEdit(id) {
    if (!editingTitle.trim()) return;
    try {
      const updated = await updateTodo(id, { title: editingTitle });
      setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)));
      setEditingId(null);
      setEditingTitle("");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="app app-todos">
      <main className="page">
        <div className="hero" aria-hidden="true">
          <div className="hero-overlay">
            <p className="hero-tag">Mon espace du jour</p>
          </div>
        </div>

        <header className="header header-row">
          <div>
            <p className="kicker">Liste de tâches</p>
            <h1>Toodo</h1>
            <p className="subtitle">
              {userName ? `Bonjour ${userName}, ` : ""}note ce que tu dois faire, puis coche au fur et à mesure.
            </p>
          </div>
          <button className="btn btn-ghost" type="button" onClick={onLogout}>
            Déconnexion
          </button>
        </header>

        <form className="add-form" onSubmit={handleAdd}>
          <label className="field">
            <span className="field-label">Nouvelle tâche</span>
            <input
              className="input"
              type="text"
              placeholder="Ex : appeler le médecin"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>
          <button className="btn btn-primary" type="submit">
            Ajouter
          </button>
        </form>

        {error && <div className="error-banner">{error}</div>}

        <div className="toolbar">
          <div className="filters" aria-label="Filtres">
            <button className={`chip ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")} type="button">Toutes</button>
            <button className={`chip ${filter === "active" ? "active" : ""}`} onClick={() => setFilter("active")} type="button">À faire</button>
            <button className={`chip ${filter === "done" ? "active" : ""}`} onClick={() => setFilter("done")} type="button">Terminées</button>
          </div>
          <span className="counter">{remaining} restante{remaining > 1 ? "s" : ""} / {todos.length}</span>
        </div>

        <section className="list" aria-label="Tâches">
          {loading ? (
            <p className="empty">Chargement...</p>
          ) : filteredTodos.length === 0 ? (
            <div className="empty">
              <p className="empty-title">Rien à afficher.</p>
              <p className="empty-text">Ajoute une tâche avec le champ ci-dessus.</p>
            </div>
          ) : (
            filteredTodos.map((todo) => (
              <article key={todo._id} className={`todo-item ${todo.completed ? "done" : ""}`}>
                <label className="check-wrap">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => handleToggle(todo)}
                    aria-label={`Marquer "${todo.title}" comme terminée`}
                  />
                  <span className="checkmark" aria-hidden="true" />
                </label>

                <div className="todo-content">
                  {editingId === todo._id ? (
                    <input
                      className="edit-input"
                      value={editingTitle}
                      onChange={(e) => setEditingTitle(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") saveEdit(todo._id);
                        if (e.key === "Escape") setEditingId(null);
                      }}
                      aria-label="Modifier la tâche"
                      autoFocus
                    />
                  ) : (
                    <>
                      <p className="todo-title">{todo.title}</p>
                      <p className="todo-meta">Ajoutée le {formatDate(todo.createdAt)}</p>
                    </>
                  )}
                </div>

                <div className="todo-actions">
                  {editingId === todo._id ? (
                    <button className="text-btn" onClick={() => saveEdit(todo._id)} type="button">Enregistrer</button>
                  ) : (
                    <button className="text-btn" onClick={() => startEdit(todo)} type="button">Modifier</button>
                  )}
                  <button className="text-btn danger" onClick={() => handleDelete(todo._id)} type="button">Supprimer</button>
                </div>
              </article>
            ))
          )}
        </section>

        <footer className="footer">
          <p>Toodo — petit projet React / Node / MongoDB</p>
        </footer>
      </main>
    </div>
  );
}
