import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFilms } from "../context/FilmsContext.jsx";
import FilmForm from "../components/FilmForm.jsx";
import Message from "../components/Message.jsx";

export default function AjouterFilm() {
  const { addFilm } = useFilms();
  const navigate = useNavigate();
  const [created, setCreated] = useState(null);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleSubmit = async (data) => {
    const film = await addFilm(data);
    setCreated(film);
    timer.current = setTimeout(
      () => navigate("/films", { state: { message: `« ${film.titre} » a été ajouté.` } }),
      1500
    );
  };

  return (
    <section>
      <div className="page-head"><h1>Ajouter un film</h1></div>
      {created ? (
        <Message type="success">« {created.titre} » a bien été ajouté. Redirection vers la liste…</Message>
      ) : (
        <FilmForm onSubmit={handleSubmit} submitLabel="Ajouter le film" cancelTo="/films" />
      )}
    </section>
  );
}
