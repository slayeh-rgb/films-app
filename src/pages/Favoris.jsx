import { useContext } from "react";
import { Link } from "react-router-dom";
import { FilmContext } from "../context/FilmContext.js";
import { FavorisContext } from "../context/FavorisContext.js";
import FilmCard from "../components/FilmCard.jsx";
import Loader from "../components/Loader.jsx";
import Message from "../components/Message.jsx";

export default function Favoris() {
  const { films, loading, error } = useContext(FilmContext);
  const { ids } = useContext(FavorisContext);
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
