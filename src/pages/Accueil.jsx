import { Link } from "react-router-dom";
import Logo from "../components/Logo.jsx";

export default function Accueil() {
  return (
    <section className="hero">
      <div className="hero__strip" aria-hidden="true" />
      <div className="hero__content">
        <Logo size={72} />
        <h1>CinéCatalogue</h1>
        <p>
          Votre catalogue de films, tenu à jour par vous : parcourez la collection,
          retrouvez un titre par sa recherche ou son genre, puis ajoutez, corrigez
          ou retirez des fiches en quelques clics.
        </p>
        <Link to="/films" className="btn btn--lg">Découvrir les films</Link>
      </div>
      <div className="hero__strip" aria-hidden="true" />
    </section>
  );
}
