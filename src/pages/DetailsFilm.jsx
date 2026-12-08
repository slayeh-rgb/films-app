import { useContext, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FilmContext } from "../context/FilmContext.js";
import { FavorisContext } from "../context/FavorisContext.js";
import Affiche from "../components/Affiche.jsx";
import FavoriButton from "../components/FavoriButton.jsx";
import Loader from "../components/Loader.jsx";
import Message from "../components/Message.jsx";

export default function DetailsFilm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { films, loading, error, supprimerFilm } = useContext(FilmContext);
  const { retirerFavori } = useContext(FavorisContext);

  const [confirmation, setConfirmation] = useState(false);
  const [suppression, setSuppression] = useState(false);
  const [erreurSuppression, setErreurSuppression] = useState("");

  const film = films.find((f) => String(f.id) === id);

  async function handleSupprimer() {
    setSuppression(true);
    setErreurSuppression("");
    try {
      await supprimerFilm(film.id);
      retirerFavori(film.id);
      navigate("/films", { state: { message: `« ${film.titre} » a été supprimé.` } });
    } catch (err) {
      setErreurSuppression(err.message);
      setSuppression(false);
    }
  }

  if (loading) return <Loader label="Chargement du film…" />;
  if (error) return <Message type="error">{error}</Message>;

  if (!film)
    return (
      <section className="empty">
        <h1>Film introuvable</h1>
        <p>Aucun film ne correspond à l'identifiant « {id} ».</p>
        <Link to="/films" className="btn">Retour à la liste</Link>
      </section>
    );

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

        {erreurSuppression && <Message type="error">{erreurSuppression}</Message>}

        <div className="details__actions">
          <FavoriButton filmId={film.id} titre={film.titre} withLabel />
          <Link to={`/films/modifier/${film.id}`} className="btn">Modifier</Link>
          {!confirmation && (
            <button className="btn btn--danger" onClick={() => setConfirmation(true)}>Supprimer</button>
          )}
        </div>

        {confirmation && (
          <div className="confirm" role="alertdialog" aria-label="Confirmer la suppression">
            <p>Supprimer « {film.titre} » ? Cette action est définitive.</p>
            <div>
              <button className="btn btn--danger" onClick={handleSupprimer} disabled={suppression}>
                {suppression ? "Suppression…" : "Oui, supprimer"}
              </button>
              <button className="btn btn--ghost" onClick={() => setConfirmation(false)} disabled={suppression}>
                Annuler
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
