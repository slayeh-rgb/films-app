import { Link } from "react-router-dom";
import { useFilms } from "../context/FilmsContext.jsx";
import { useFavoris } from "../context/FavorisContext.jsx";
import FilmCard from "../components/FilmCard.jsx";
import Loader from "../components/Loader.jsx";
import Message from "../components/Message.jsx";

export default function Favoris() {
  const { films, loading, error } = useFilms();
  const { ids } = useFavoris();
  const favoris = films.filter((f) => ids.includes(String(f.id)));

  return (
    <section>
      <div className="page-head"><h1>Mes favoris</h1></div>
      {loading && <Loader />}
      {error && <Message type="error">{error}</Message>}
      {!loading && !error && (favoris.length === 0 ? (
        <div className="empty">
          <p>Vous n'avez aucun favori. Cliquez sur le cœur d'un film pour le retrouver ici.</p>
          <Link to="/films" className="btn">Parcourir les films</Link>
        </div>
      ) : (
        <div className="grid">
          {favoris.map((f) => <FilmCard key={f.id} film={f} />)}
        </div>
      ))}
    </section>
  );
}
