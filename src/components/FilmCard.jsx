import { Link } from "react-router-dom";
import FavoriteButton from "./FavoriteButton.jsx";

export default function FilmCard({ film }) {
  return (
    <article className="card">
      <div className="poster-wrap">
        <img src={film.affiche} alt={`Affiche de ${film.titre}`} loading="lazy"
             onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} />
        <FavoriteButton filmId={film.id} />
      </div>
      <div className="card-body">
        <h3>{film.titre}</h3>
        <p className="muted">{film.genre} · {film.annee}</p>
        <p className="rating">★ {film.note}/10</p>
        <Link className="btn btn-outline" to={`/films/${film.id}`}>Voir les détails</Link>
      </div>
    </article>
  );
}
