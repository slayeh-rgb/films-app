import { Link } from "react-router-dom";
import { useFilms } from "../context/FilmsContext.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";
import FilmCard from "../components/FilmCard.jsx";

export default function Favorites() {
  const { films, loading } = useFilms();
  const { ids } = useFavorites();
  const favs = films.filter((f) => ids.includes(String(f.id)));

  return (
    <section>
      <h1>Mes favoris</h1>
      {loading && <p className="state">Chargement…</p>}
      {!loading && favs.length === 0 && (
        <div className="state">
          <p>Vous n'avez aucun favori pour le moment. Cliquez sur ♡ sur un film pour l'ajouter.</p>
          <Link className="btn" to="/films">Parcourir les films</Link>
        </div>
      )}
      <div className="grid">{favs.map((f) => <FilmCard key={f.id} film={f} />)}</div>
    </section>
  );
}
