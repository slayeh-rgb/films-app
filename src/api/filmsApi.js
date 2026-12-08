const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/movies";

async function request(url, options = {}) {
  let res;
  try {
    res = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error(
      "Impossible de joindre l'API. Vérifiez qu'elle est lancée (npm start dans api-films)."
    );
  }

  if (!res.ok) {
    let message = `Erreur ${res.status}`;
    try {
      const data = await res.json();
      if (Array.isArray(data.errors)) message = data.errors.join(" ");
    } catch {
      /* corps vide */
    }
    const error = new Error(message);
    error.status = res.status;
    throw error;
  }
  return res.json();
}

export const getFilms = () => request(API_URL);
export const getFilm = (id) => request(`${API_URL}/${id}`);
export const createFilm = (film) =>
  request(API_URL, { method: "POST", body: JSON.stringify(film) });
export const updateFilm = (id, film) =>
  request(`${API_URL}/${id}`, { method: "PUT", body: JSON.stringify(film) });
export const deleteFilm = (id) => request(`${API_URL}/${id}`, { method: "DELETE" });
