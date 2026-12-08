const API_URL = "http://localhost:3000/films";

async function request(url, options) {
  const res = await fetch(url, options);
  if (res.status === 404) {
    const err = new Error("Introuvable");
    err.status = 404;
    throw err;
  }
  if (!res.ok) throw new Error(`Erreur serveur (${res.status})`);
  return res.status === 204 ? null : res.json();
}

const json = (method, body) => ({
  method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

export const getFilms = () => request(API_URL);
export const getFilm = (id) => request(`${API_URL}/${id}`);
export const createFilm = (film) => request(API_URL, json("POST", film));
export const updateFilm = (id, film) => request(`${API_URL}/${id}`, json("PUT", film));
export const deleteFilm = (id) => request(`${API_URL}/${id}`, { method: "DELETE" });
