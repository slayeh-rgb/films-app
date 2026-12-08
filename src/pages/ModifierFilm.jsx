import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import * as api from "../api/filmsApi.js";
import { useFilms } from "../context/FilmsContext.jsx";
import FilmForm from "../components/FilmForm.jsx";
import Loader from "../components/Loader.jsx";
import Message from "../components/Message.jsx";

export default function ModifierFilm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { editFilm } = useFilms();
  const [film, setFilm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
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

  const handleSubmit = async (data) => {
    await editFilm(id, { ...data, id: film.id });
    navigate(`/films/${id}`);
  };

  if (loading) return <Loader label="Chargement du film…" />;
  if (notFound)
    return (
      <section className="empty">
        <h1>Film introuvable</h1>
        <p>Impossible de modifier un film qui n'existe pas.</p>
        <Link to="/films" className="btn">Retour à la liste</Link>
      </section>
    );
  if (error) return <Message type="error">{error}</Message>;

  return (
    <section>
      <div className="page-head"><h1>Modifier « {film.titre} »</h1></div>
      <FilmForm
        initialValues={film}
        onSubmit={handleSubmit}
        submitLabel="Enregistrer les modifications"
        cancelTo={`/films/${id}`}
      />
    </section>
  );
}
