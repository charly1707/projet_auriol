const API_URL = import.meta.env.VITE_API_URL || "/api/todos";

export async function fetchTodos() {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error("Impossible de charger les tâches");
  return response.json();
}

export async function createTodo(title) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Erreur lors de la création");
  return data;
}

export async function updateTodo(id, updates) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Erreur lors de la mise à jour");
  return data;
}

export async function deleteTodo(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Erreur lors de la suppression");
  return data;
}
