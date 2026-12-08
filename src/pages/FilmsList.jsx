import { useMemo, useState } from "react";
import { useFilms } from "../context/FilmsContext.jsx";
import FilmCard from "../components/FilmCard.jsx";
import { GENRES } from "../utils/validation.js";

export default function FilmsList() {
  const { films, loading, error, loadFilms } = useFilms();
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");

  // Genres proposés : liste de base + genres présents dans les données
  const genres = useMemo(
    () => [...new Set([...GENRES, ...films.map((f) => f.genre)])].sort((a, b) => a.localeCompare(b, "fr")),
    [films]
  );

  const filtered = films.filter(
    (f) =>
      f.titre.toLowerCase().includes(search.trim().toLowerCase()) &&
      (genre === "" || f.genre === genre)
  );

  return (
    <section>
      <h1>Les films</h1>
      <div className="toolbar">
        <input type="search" placeholder="Rechercher par titre…" value={search}
               onChange={(e) => setSearch(e.target.value)} aria-label="Rechercher par titre" />
        <select value={genre} onChange={(e) => setGenre(e.target.value)} aria-label="Filtrer par genre">
          <option value="">Tous les genres</option>
          {genres.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>

      {loading && <p className="state">Chargement des films…</p>}
      {error && (
        <div className="state error-state">
          <p>{error}</p>
          <button className="btn btn-outline" onClick={loadFilms}>Réessayer</button>
        </div>
      )}
      {!loading && !error && filtered.length === 0 && (
        <p className="state">Aucun film ne correspond à votre recherche.</p>
      )}
      <div className="grid">
        {filtered.map((f) => <FilmCard key={f.id} film={f} />)}
      </div>
    </section>
  );
}
