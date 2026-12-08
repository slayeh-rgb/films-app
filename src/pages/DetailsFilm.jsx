import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import * as api from "../api/filmsApi.js";
import { useFilms } from "../context/FilmsContext.jsx";
import { useFavoris } from "../context/FavorisContext.jsx";
import Affiche from "../components/Affiche.jsx";
import FavoriButton from "../components/FavoriButton.jsx";
import Loader from "../components/Loader.jsx";
import Message from "../components/Message.jsx";

export default function DetailsFilm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { removeFilm } = useFilms();
  const { removeFavori } = useFavoris();

  const [film, setFilm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setNotFound(false);
    setError("");
    api
      .getFilm(id)
      .then((data) => !cancelled && setFilm(data))
      .catch((e) => {
        if (cancelled) return;
        if (e.status === 404) setNotFound(true);
        else setError(e.message);
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleDelete = async () => {
    setDeleting(true);
    setError("");
    try {
      await removeFilm(id);
      removeFavori(id);
      navigate("/films", { state: { message: `« ${film.titre} » a été supprimé.` } });
    } catch (e) {
      setError(e.message);
      setDeleting(false);
    }
  };

  if (loading) return <Loader label="Chargement du film…" />;

  if (notFound)
    return (
      <section className="empty">
        <h1>Film introuvable</h1>
        <p>Aucun film ne correspond à l'identifiant « {id} ».</p>
        <Link to="/films" className="btn">Retour à la liste</Link>
      </section>
    );

  if (error && !film) return <Message type="error">{error}</Message>;

  return (
    <section className="details">
      <Affiche className="details__poster" src={film.affiche} titre={film.titre} />
      <div className="details__info">
        <Link to="/films" className="back">Retour à la liste</Link>
        <h1>{film.titre}</h1>
        <dl className="facts">
          <div><dt>Réalisateur</dt><dd>{film.realisateur}</dd></div>
          <div><dt>Genre</dt><dd>{film.genre}</dd></div>
          <div><dt>Année de sortie</dt><dd>{film.annee}</dd></div>
          <div><dt>Durée</dt><dd>{film.duree} min</dd></div>
          <div><dt>Note</dt><dd className="note">{Number(film.note).toFixed(1)} / 10</dd></div>
        </dl>

        {error && <Message type="error">{error}</Message>}

        <div className="details__actions">
          <FavoriButton filmId={film.id} titre={film.titre} withLabel />
          <Link to={`/films/modifier/${film.id}`} className="btn">Modifier</Link>
          {!confirming && (
            <button className="btn btn--danger" onClick={() => setConfirming(true)}>Supprimer</button>
          )}
        </div>

        {confirming && (
          <div className="confirm" role="alertdialog" aria-label="Confirmer la suppression">
            <p>Supprimer « {film.titre} » ? Cette action est définitive.</p>
            <div>
              <button className="btn btn--danger" onClick={handleDelete} disabled={deleting}>
                {deleting ? "Suppression…" : "Oui, supprimer"}
              </button>
              <button className="btn btn--ghost" onClick={() => setConfirming(false)} disabled={deleting}>
                Annuler
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
