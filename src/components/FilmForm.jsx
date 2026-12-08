import { useState } from "react";
import { GENRES, EMPTY_FILM, validateFilm, toFilmPayload } from "../utils/validation.js";

export default function FilmForm({ initialValues = EMPTY_FILM, onSubmit, submitLabel }) {
  const [values, setValues] = useState({ ...EMPTY_FILM, ...initialValues });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validateFilm(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setSubmitting(true);
    setServerError("");
    try {
      await onSubmit(toFilmPayload(values));
    } catch {
      setServerError("L'enregistrement a échoué. Vérifiez que l'API est lancée puis réessayez.");
      setSubmitting(false);
    }
  };

  const field = (name, label, props = {}) => (
    <div className={`field ${errors[name] ? "has-error" : ""}`}>
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} value={values[name]} onChange={handleChange} {...props} />
      {errors[name] && <p className="error">{errors[name]}</p>}
    </div>
  );

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {field("titre", "Titre", { type: "text" })}
      {field("realisateur", "Réalisateur", { type: "text" })}

      <div className={`field ${errors.genre ? "has-error" : ""}`}>
        <label htmlFor="genre">Genre</label>
        <select id="genre" name="genre" value={values.genre} onChange={handleChange}>
          <option value="">Choisir un genre…</option>
          {[...new Set([...GENRES, values.genre].filter(Boolean))].map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
        {errors.genre && <p className="error">{errors.genre}</p>}
      </div>

      <div className="row">
        {field("annee", "Année de sortie", { type: "number" })}
        {field("duree", "Durée (minutes)", { type: "number" })}
        {field("note", "Note (0 à 10)", { type: "number", step: "0.1" })}
      </div>

      {field("affiche", "URL de l'affiche", { type: "url", placeholder: "https://…" })}

      {serverError && <p className="error banner">{serverError}</p>}
      <button className="btn" type="submit" disabled={submitting}>
        {submitting ? "Enregistrement…" : submitLabel}
      </button>
    </form>
  );
}
