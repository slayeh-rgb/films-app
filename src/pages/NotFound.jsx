import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="empty">
      <h1>404</h1>
      <p>Page introuvable</p>
      <Link to="/" className="btn">Retour à l'accueil</Link>
    </section>
  );
}
