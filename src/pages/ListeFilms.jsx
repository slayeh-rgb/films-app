import { useContext, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FilmContext } from "../context/FilmContext.js";
import { GENRES } from "../utils/constants.js";
import FilmCard from "../components/FilmCard.jsx";
import Loader from "../components/Loader.jsx";
import Message from "../components/Message.jsx";

export default function ListeFilms() {
  const { films, loading, error, chargerFilms } = useContext(FilmContext);
  const location = useLocation();
  const flash = location.state?.message;

  const [recherche, setRecherche] = useState("");
  const [genre, setGenre] = useState("");

  const genres = useMemo(
    () => [...new Set([...GENRES, ...films.map((f) => f.genre)])].sort((a, b) => a.localeCompare(b, "fr")),
    [films]
  );

  const resultats = useMemo(() => {
    const terme = recherche.trim().toLowerCase();
    return films.filter(
      (f) => f.titre.toLowerCase().includes(terme) && (!genre || f.genre === genre)
    );
  }, [films, recherche, genre]);

  return (
    <section>
      <div className="page-head">
        <h1>Les films</h1>
        <Link to="/films/ajouter" className="btn">Ajouter un film</Link>
      </div>

      {flash && <Message type="success">{flash}</Message>}

      <div className="toolbar">
        <div className="field">
          <label htmlFor="recherche">Rechercher par titre</label>
          <input id="recherche" type="search" value={recherche} onChange={(e) => setRecherche(e.target.value)} placeholder="Ex. Inception" />
        </div>
        <div className="field">
          <label htmlFor="filtre-genre">Genre</label>
          <select id="filtre-genre" value={genre} onChange={(e) => setGenre(e.target.value)}>
            <option value="">Tous les genres</option>
            {genres.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
      </div>

      {loading && <Loader label="Chargement des films…" />}
      {error && (
        <Message type="error" action={<button className="btn btn--ghost btn--sm" onClick={chargerFilms}>Réessayer</button>}>
          {error}
        </Message>
      )}

      {!loading && !error && (
        <>
          <p className="count">{resultats.length} film{resultats.length > 1 ? "s" : ""}</p>
          {resultats.length === 0 ? (
            <Message>
              Aucun film ne correspond à votre recherche. Modifiez le titre ou choisissez un autre genre.
            </Message>
          ) : (
            <div className="grid">
              {resultats.map((f) => <FilmCard key={f.id} film={f} />)}
            </div>
          )}
        </>
      )}
    </section>
  );
}
