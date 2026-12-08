import { useContext } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FilmContext } from "../context/FilmContext.js";
import FilmForm from "../components/FilmForm.jsx";
import Loader from "../components/Loader.jsx";
import Message from "../components/Message.jsx";

export default function ModifierFilm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { films, loading, error, modifierFilm } = useContext(FilmContext);

  const film = films.find((f) => String(f.id) === id);

  async function handleModifier(filmModifie) {
    await modifierFilm(film.id, { ...filmModifie, id: film.id });
    navigate(`/films/${film.id}`);
  }

  if (loading) return <Loader label="Chargement du film…" />;
  if (error) return <Message type="error">{error}</Message>;

  if (!film)
    return (
      <section className="empty">
        <h1>Film introuvable</h1>
        <p>Impossible de modifier un film qui n'existe pas.</p>
        <Link to="/films" className="btn">Retour à la liste</Link>
      </section>
    );

  return (
    <section>
      <div className="page-head"><h1>Modifier « {film.titre} »</h1></div>
      <FilmForm
        initialValues={film}
        onSubmit={handleModifier}
        submitLabel="Enregistrer les modifications"
        cancelTo={`/films/${film.id}`}
      />
    </section>
  );
}
