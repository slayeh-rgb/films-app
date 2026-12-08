import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FilmContext } from "../context/FilmContext.js";
import FilmForm from "../components/FilmForm.jsx";
import Message from "../components/Message.jsx";

export default function AjouterFilm() {
  const { ajouterFilm } = useContext(FilmContext);
  const navigate = useNavigate();
  const [filmAjoute, setFilmAjoute] = useState(null);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  // Le composant appelle seulement le Context (pas d'API directe)
  async function handleAjouter(nouveauFilm) {
    const film = await ajouterFilm(nouveauFilm);
    setFilmAjoute(film);
    timer.current = setTimeout(
      () => navigate("/films", { state: { message: `« ${film.titre} » a été ajouté.` } }),
      1500
    );
  }

  return (
    <section>
      <div className="page-head"><h1>Ajouter un film</h1></div>
      {filmAjoute ? (
        <Message type="success">
          « {filmAjoute.titre} » a bien été ajouté. Redirection vers la liste…
        </Message>
      ) : (
        <FilmForm onSubmit={handleAjouter} submitLabel="Ajouter le film" cancelTo="/films" />
      )}
    </section>
  );
}
