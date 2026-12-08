const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/movies";

// Récupérer tous les films (GET)
export async function getFilms() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Erreur lors du chargement des films");
  }

  return await response.json();
}

// Ajouter un film (POST)
export async function addFilm(film) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(film),
  });

  if (!response.ok) {
    throw new Error("Erreur lors de l'ajout");
  }

  return await response.json();
}

// Modifier un film (PUT)
export async function updateFilm(id, film) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(film),
  });

  if (!response.ok) {
    throw new Error("Erreur lors de la modification");
  }

  return await response.json();
}

// Supprimer un film (DELETE)
export async function deleteFilm(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Erreur lors de la suppression");
  }
}
