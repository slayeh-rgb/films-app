import { Link, NavLink } from "react-router-dom";
import Logo from "./Logo.jsx";
import { useFavoris } from "../context/FavorisContext.jsx";

export default function Navbar() {
  const { ids } = useFavoris();
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="brand">
          <Logo />
          <span>CinéCatalogue</span>
        </Link>
        <nav className="navbar__links" aria-label="Navigation principale">
          <NavLink to="/" end>Accueil</NavLink>
          <NavLink to="/films" end>Films</NavLink>
          <NavLink to="/films/ajouter">Ajouter</NavLink>
          <NavLink to="/favoris">
            Mes favoris <span className="badge" aria-label={`${ids.length} favoris`}>{ids.length}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
