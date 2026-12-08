import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFilms } from "../context/FilmsContext.jsx";
import FilmForm from "../components/FilmForm.jsx";

export default function AddFilm() {
  const { addFilm } = useFilms();
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (data) => {
    await addFilm(data);
    setSuccess(true);
    setTimeout(() => navigate("/films"), 1500); // laisse le temps de lire la confirmation
  };

  return (
    <section>
      <h1>Ajouter un film</h1>
      {success && <p className="success banner">Film ajouté avec succès. Redirection vers la liste…</p>}
      <FilmForm onSubmit={handleSubmit} submitLabel="Ajouter le film" />
    </section>
  );
}
