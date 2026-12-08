import { PLACEHOLDER } from "../utils/constants.js";

export default function Affiche({ src, titre, className = "" }) {
  return (
    <img
      className={className}
      src={src}
      alt={`Affiche de ${titre}`}
      loading="lazy"
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = PLACEHOLDER;
      }}
    />
  );
}
