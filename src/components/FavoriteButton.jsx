import { useFavorites } from "../context/FavoritesContext.jsx";

export default function FavoriteButton({ filmId }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(filmId);
  return (
    <button
      type="button"
      className={`heart ${active ? "active" : ""}`}
      onClick={() => toggleFavorite(filmId)}
      aria-pressed={active}
      aria-label={active ? "Retirer des favoris" : "Ajouter aux favoris"}
    >
      {active ? "♥" : "♡"}
    </button>
  );
}
