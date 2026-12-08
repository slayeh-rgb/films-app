import { Link } from "react-router-dom";
import Affiche from "./Affiche.jsx";
import FavoriButton from "./FavoriButton.jsx";

export default function FilmCard({ film }) {
  return (
    <article className="card">
      <div className="card__poster">
        <Affiche src={film.affiche} titre={film.titre} />
        <FavoriButton filmId={film.id} titre={film.titre} />
        <span className="rating" title="Note sur 10">{Number(film.note).toFixed(1)}<small>/10</small></span>
      </div>
      <div className="card__body">
        <h3>{film.titre}</h3>
        <p className="card__meta">{film.genre}, {film.annee}</p>
        <Link to={`/films/${film.id}`} className="btn btn--ghost btn--block">
          Voir les détails
        </Link>
      </div>
    </article>
  );
}
