export const GENRES = [
  "Action", "Aventure", "Animation", "Comédie", "Crime", "Drame",
  "Fantastique", "Horreur", "Romance", "Science-fiction", "Thriller",
];

export const EMPTY_FILM = {
  titre: "", realisateur: "", genre: "", annee: "", duree: "", note: "", affiche: "",
};

const isUrl = (value) => {
  try {
    const u = new URL(value);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
};

export function validateFilm(f) {
  const errors = {};
  const currentYear = new Date().getFullYear();
  const num = (v) => (String(v).trim() === "" ? NaN : Number(v));

  if (!f.titre.trim()) errors.titre = "Le titre est obligatoire.";
  if (!f.realisateur.trim()) errors.realisateur = "Le réalisateur est obligatoire.";
  if (!f.genre) errors.genre = "Choisissez un genre.";

  const annee = num(f.annee);
  if (!Number.isInteger(annee) || annee < 1888 || annee > currentYear)
    errors.annee = `L'année doit être un nombre entre 1888 et ${currentYear}.`;

  const duree = num(f.duree);
  if (Number.isNaN(duree) || duree <= 0)
    errors.duree = "La durée doit être un nombre strictement positif.";

  const note = num(f.note);
  if (Number.isNaN(note) || note < 0 || note > 10)
    errors.note = "La note doit être un nombre entre 0 et 10.";

  if (!isUrl(String(f.affiche).trim())) errors.affiche = "Saisissez une URL d'image valide (http ou https).";

  return errors;
}

// Convertit les champs texte du formulaire en types corrects avant envoi à l'API
export const toFilmPayload = (f) => ({
  titre: f.titre.trim(),
  realisateur: f.realisateur.trim(),
  genre: f.genre,
  annee: Number(f.annee),
  duree: Number(f.duree),
  note: Number(f.note),
  affiche: String(f.affiche).trim(),
});
