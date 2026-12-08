import { useEffect, useState } from "react";
import { FavorisContext } from "./FavorisContext.js";

const STORAGE_KEY = "favoris-films";

function lireStockage() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function FavorisProvider({ children }) {
  const [ids, setIds] = useState(lireStockage);

  // Conserver les favoris après un rechargement (localStorage)
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  }, [ids]);

  function estFavori(id) {
    return ids.includes(String(id));
  }

  function basculerFavori(id) {
    setIds((anciens) =>
      anciens.includes(String(id))
        ? anciens.filter((x) => x !== String(id))
        : [...anciens, String(id)]
    );
  }

  function retirerFavori(id) {
    setIds((anciens) => anciens.filter((x) => x !== String(id)));
  }

  return (
    <FavorisContext.Provider value={{ ids, estFavori, basculerFavori, retirerFavori }}>
      {children}
    </FavorisContext.Provider>
  );
}
