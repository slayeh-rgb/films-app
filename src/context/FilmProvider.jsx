import { useEffect, useState } from "react";
import { FilmContext } from "./FilmContext.js";
import { getFilms, addFilm, updateFilm, deleteFilm } from "../services/filmService.js";

export default function FilmProvider({ children }) {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // erreur de chargement de la liste

  // Récupérer les films au démarrage
  async function chargerFilms() {
    try {
      setLoading(true);
      setError(null);
      const data = await getFilms();
      setFilms(data);
    } catch (err) {
      // fetch() échoue (TypeError) quand l'API n'est pas lancée
      setError(
        err instanceof TypeError
          ? "Impossible de joindre l'API. Vérifiez qu'elle est lancée (npm start dans api-films)."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    chargerFilms();
  }, []);

  // Les erreurs d'ajout / modification / suppression sont relancées (throw)
  // pour que le composant appelant les affiche à l'utilisateur.

  // Ajouter un film
  async function ajouterFilm(nouveauFilm) {
    const data = await addFilm(nouveauFilm);
    setFilms((anciens) => [...anciens, data]);
    return data;
  }

  // Modifier un film
  async function modifierFilm(id, filmModifie) {
    const data = await updateFilm(id, filmModifie);
    setFilms((anciens) => anciens.map((f) => (String(f.id) === String(id) ? data : f)));
    return data;
  }

  // Supprimer un film
  async function supprimerFilm(id) {
    await deleteFilm(id);
    setFilms((anciens) => anciens.filter((f) => String(f.id) !== String(id)));
  }

  return (
    <FilmContext.Provider
      value={{ films, loading, error, chargerFilms, ajouterFilm, modifierFilm, supprimerFilm }}
    >
      {children}
    </FilmContext.Provider>
  );
}
