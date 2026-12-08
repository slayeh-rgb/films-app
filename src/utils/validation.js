export function validateFilm(values) {
  const errors = {};
  const currentYear = new Date().getFullYear();

  if (!values.titre.trim()) errors.titre = "Le titre est obligatoire.";
  if (!values.realisateur.trim())
    errors.realisateur = "Le réalisateur est obligatoire.";
  if (!values.genre) errors.genre = "Choisissez un genre.";

  const annee = Number(values.annee);
  if (values.annee === "" || !Number.isInteger(annee))
    errors.annee = "Saisissez une année valide (nombre entier).";
  else if (annee < 1888 || annee > currentYear)
    errors.annee = `L'année doit être comprise entre 1888 et ${currentYear}.`;

  const duree = Number(values.duree);
  if (values.duree === "" || Number.isNaN(duree) || duree <= 0)
    errors.duree = "La durée doit être un nombre strictement positif.";

  const note = Number(values.note);
  if (values.note === "" || Number.isNaN(note) || note < 0 || note > 10)
    errors.note = "La note doit être comprise entre 0 et 10.";

  if (!isValidUrl(values.affiche.trim()))
    errors.affiche = "Saisissez une URL d'image valide (http:// ou https://).";

  return errors;
}

function isValidUrl(value) {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}
