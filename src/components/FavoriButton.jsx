import { useContext } from "react";
import { FavorisContext } from "../context/FavorisContext.js";
import HeartIcon from "./HeartIcon.jsx";

export default function FavoriButton({ filmId, titre, withLabel = false }) {
  const { estFavori, basculerFavori } = useContext(FavorisContext);
  const active = estFavori(filmId);
  const label = active ? "Retirer des favoris" : "Ajouter aux favoris";
  return (
    <button
      type="button"
      className={`fav-btn ${active ? "is-active" : ""} ${withLabel ? "fav-btn--label" : ""}`}
      onClick={() => basculerFavori(filmId)}
      aria-pressed={active}
      aria-label={`${label} : ${titre}`}
      title={label}
    >
      <HeartIcon filled={active} />
      {withLabel && <span>{label}</span>}
    </button>
  );
}
