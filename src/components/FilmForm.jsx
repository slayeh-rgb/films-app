import { useState } from "react";
import { Link } from "react-router-dom";
import { GENRES } from "../utils/constants.js";
import { validateFilm } from "../utils/validation.js";
import Message from "./Message.jsx";
import Affiche from "./Affiche.jsx";

const EMPTY = { titre: "", realisateur: "", genre: "", annee: "", duree: "", note: "", affiche: "" };

export default function FilmForm({ initialValues, onSubmit, submitLabel, cancelTo }) {
  const [values, setValues] = useState(() => ({ ...EMPTY, ...toStrings(initialValues) }));
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [saving, setSaving] = useState(false);

  const genres = values.genre && !GENRES.includes(values.genre) ? [...GENRES, values.genre] : GENRES;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    const found = validateFilm(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSaving(true);
    try {
      await onSubmit({
        titre: values.titre.trim(),
        realisateur: values.realisateur.trim(),
        genre: values.genre,
        annee: Number(values.annee),
        duree: Number(values.duree),
        note: Number(values.note),
        affiche: values.affiche.trim(),
      });
    } catch (err) {
      setApiError(err.message);
      setSaving(false);
    }
  };

  const field = (name, label, props = {}) => (
    <div className={`field ${errors[name] ? "field--error" : ""}`}>
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        value={values[name]}
        onChange={handleChange}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `${name}-err` : undefined}
        {...props}
      />
      {errors[name] && <p className="field__error" id={`${name}-err`}>{errors[name]}</p>}
    </div>
  );

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="form__grid">
        <div className="form__fields">
          {field("titre", "Titre", { type: "text" })}
          {field("realisateur", "Réalisateur", { type: "text" })}

          <div className={`field ${errors.genre ? "field--error" : ""}`}>
            <label htmlFor="genre">Genre</label>
            <select id="genre" name="genre" value={values.genre} onChange={handleChange} aria-invalid={Boolean(errors.genre)}>
              <option value="">Choisir un genre…</option>
              {genres.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
            {errors.genre && <p className="field__error">{errors.genre}</p>}
          </div>

          <div className="form__row">
            {field("annee", "Année de sortie", { type: "number", inputMode: "numeric" })}
            {field("duree", "Durée (minutes)", { type: "number", inputMode: "numeric" })}
            {field("note", "Note (0 à 10)", { type: "number", step: "0.1", inputMode: "decimal" })}
          </div>

          {field("affiche", "URL de l'affiche", { type: "url", placeholder: "https://…" })}
        </div>

        <div className="form__preview" aria-label="Aperçu de l'affiche">
          <Affiche src={values.affiche.trim() || "invalid"} titre={values.titre || "ce film"} />
        </div>
      </div>

      {apiError && <Message type="error">{apiError}</Message>}

      <div className="form__actions">
        <button type="submit" className="btn" disabled={saving}>
          {saving ? "Enregistrement…" : submitLabel}
        </button>
        <Link to={cancelTo} className="btn btn--ghost">Annuler</Link>
      </div>
    </form>
  );
}

function toStrings(obj = {}) {
  return Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, v == null ? "" : String(v)]));
}
