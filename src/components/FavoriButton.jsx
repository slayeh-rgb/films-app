import { useFavoris } from "../context/FavorisContext.jsx";
import HeartIcon from "./HeartIcon.jsx";

export default function FavoriButton({ filmId, titre, withLabel = false }) {
  const { isFavori, toggleFavori } = useFavoris();
  const active = isFavori(filmId);
  const label = active ? "Retirer des favoris" : "Ajouter aux favoris";
  return (
    <button
      type="button"
      className={`fav-btn ${active ? "is-active" : ""} ${withLabel ? "fav-btn--label" : ""}`}
      onClick={() => toggleFavori(filmId)}
      aria-pressed={active}
      aria-label={`${label} : ${titre}`}
      title={label}
    >
      <HeartIcon filled={active} />
      {withLabel && <span>{label}</span>}
    </button>
  );
}
