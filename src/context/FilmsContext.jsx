import { createContext, useCallback, useContext, useEffect, useState } from "react";
import * as api from "../api/filmsApi";

const FilmsContext = createContext(null);

export function FilmsProvider({ children }) {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadFilms = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setFilms(await api.getFilms());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFilms();
  }, [loadFilms]);

  // Les opérations passent obligatoirement par l'API, puis on met à jour l'état local.
  const addFilm = async (data) => {
    const created = await api.createFilm(data);
    setFilms((prev) => [...prev, created]);
    return created;
  };

  const editFilm = async (id, data) => {
    const updated = await api.updateFilm(id, data);
    setFilms((prev) => prev.map((f) => (String(f.id) === String(id) ? updated : f)));
    return updated;
  };

  const removeFilm = async (id) => {
    await api.deleteFilm(id);
    setFilms((prev) => prev.filter((f) => String(f.id) !== String(id)));
  };

  return (
    <FilmsContext.Provider
      value={{ films, loading, error, loadFilms, addFilm, editFilm, removeFilm }}
    >
      {children}
    </FilmsContext.Provider>
  );
}

export const useFilms = () => useContext(FilmsContext);
