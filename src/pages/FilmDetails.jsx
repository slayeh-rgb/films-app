import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getFilm } from "../api/filmsApi.js";
import { useFilms } from "../context/FilmsContext.jsx";
import FavoriteButton from "../components/FavoriteButton.jsx";

export default function FilmDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { removeFilm } = useFilms();
  const [film, setFilm] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ok | notfound | error

  useEffect(() => {
    setStatus("loading");
    getFilm(id)
      .then((data) => { setFilm(data); setStatus("ok"); })
      .catch((err) => setStatus(err.status === 404 ? "notfound" : "error"));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm(`Supprimer « ${film.titre} » ? Cette action est définitive.`)) return;
    try {
      await removeFilm(id);
      navigate("/films");
    } catch {
      alert("La suppression a échoué. Vérifiez que l'API est lancée.");
    }
  };

  if (status === "loading") return <p className="state">Chargement…</p>;
  if (status === "error") return <p className="state error-state">Erreur de connexion à l'API.</p>;
  if (status === "notfound")
    return (
      <div className="state">
        <h1>Film introuvable</h1>
        <p>Aucun film ne correspond à cet identifiant.</p>
        <Link className="btn" to="/films">Retour à la liste</Link>
      </div>
    );

  return (
    <section className="details">
      <div className="poster-wrap details-poster">
        <img src={film.affiche} alt={`Affiche de ${film.titre}`} />
        <FavoriteButton filmId={film.id} />
      </div>
      <div>
        <h1>{film.titre}</h1>
        <dl>
          <dt>Réalisateur</dt><dd>{film.realisateur}</dd>
          <dt>Genre</dt><dd>{film.genre}</dd>
          <dt>Année de sortie</dt><dd>{film.annee}</dd>
          <dt>Durée</dt><dd>{film.duree} min</dd>
          <dt>Note</dt><dd className="rating">★ {film.note}/10</dd>
        </dl>
        <div className="actions">
          <Link className="btn" to={`/films/modifier/${film.id}`}>Modifier</Link>
          <button className="btn btn-danger" onClick={handleDelete}>Supprimer</button>
          <Link className="btn btn-outline" to="/films">Retour</Link>
        </div>
      </div>
    </section>
  );
}
