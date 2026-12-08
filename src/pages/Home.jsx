import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero">
      <p className="hero-logo">🎬</p>
      <h1>CinéCatalogue</h1>
      <p className="lead">
        Parcourez votre catalogue de films, retrouvez-en un par son titre ou son genre,
        puis ajoutez, modifiez ou supprimez vos fiches en quelques clics.
      </p>
      <Link className="btn" to="/films">Découvrir les films</Link>
    </section>
  );
}
