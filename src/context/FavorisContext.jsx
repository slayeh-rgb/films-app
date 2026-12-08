import { createContext, useContext, useEffect, useState } from "react";

const FavorisContext = createContext(null);
const STORAGE_KEY = "favoris-films";

function readStorage() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function FavorisProvider({ children }) {
  const [ids, setIds] = useState(readStorage);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  }, [ids]);

  const isFavori = (id) => ids.includes(String(id));
  const toggleFavori = (id) =>
    setIds((prev) =>
      prev.includes(String(id))
        ? prev.filter((x) => x !== String(id))
        : [...prev, String(id)]
    );
  const removeFavori = (id) => setIds((prev) => prev.filter((x) => x !== String(id)));

  return (
    <FavorisContext.Provider value={{ ids, isFavori, toggleFavori, removeFavori }}>
      {children}
    </FavorisContext.Provider>
  );
}

export const useFavoris = () => useContext(FavorisContext);
