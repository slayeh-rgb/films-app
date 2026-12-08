import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext(null);
const KEY = "favoris-films";

export function FavoritesProvider({ children }) {
  // On stocke uniquement les ids (en texte) ; lecture initiale depuis localStorage
  const [ids, setIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(ids));
  }, [ids]);

  const isFavorite = (id) => ids.includes(String(id));
  const toggleFavorite = (id) =>
    setIds((prev) => {
      const s = String(id);
      return prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s];
    });

  return (
    <FavoritesContext.Provider value={{ ids, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);
