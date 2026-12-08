import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getFilm } from "../api/filmsApi.js";
import { useFilms } from "../context/FilmsContext.jsx";
import FilmForm from "../components/FilmForm.jsx";

export default function EditFilm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { editFilm } = useFilms();
  const [film, setFilm] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    getFilm(id)
      .then((data) => { setFilm(data); setStatus("ok"); })
      .catch((err) => setStatus(err.status === 404 ? "notfound" : "error"));
  }, [id]);

  const handleSubmit = async (data) => {
    await editFilm(id, { ...data, id: film.id });
    navigate(`/films/${id}`);
  };

  if (status === "loading") return <p className="state">Chargement…</p>;
  if (status === "error") return <p className="state error-state">Erreur de connexion à l'API.</p>;
  if (status === "notfound")
    return (
      <div className="state">
        <h1>Film introuvable</h1>
        <Link className="btn" to="/films">Retour à la liste</Link>
      </div>
    );

  return (
    <section>
      <h1>Modifier « {film.titre} »</h1>
      <FilmForm initialValues={film} onSubmit={handleSubmit} submitLabel="Enregistrer les modifications" />
    </section>
  );
}
