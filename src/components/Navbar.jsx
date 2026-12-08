import { NavLink, Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { useFilms } from "../context/FilmsContext.jsx";

export default function Navbar() {
  const { ids } = useFavorites();
  const { films } = useFilms();
  // On ne compte que les favoris dont le film existe encore
  const count = films.filter((f) => ids.includes(String(f.id))).length;

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo">🎬 CinéCatalogue</Link>
        <nav>
          <NavLink to="/" end>Accueil</NavLink>
          <NavLink to="/films" end>Films</NavLink>
          <NavLink to="/films/ajouter">Ajouter</NavLink>
          <NavLink to="/favoris">Favoris <span className="badge">{count}</span></NavLink>
        </nav>
      </div>
    </header>
  );
}
