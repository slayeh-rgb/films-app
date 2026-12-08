# CinéCatalogue – Application web de gestion des films

Mini-projet React.js : catalogue de films avec recherche, filtre par genre, détails, CRUD via API REST et favoris (bonus).

## Membres du groupe
- Nom Prénom 1
- Nom Prénom 2

## Technologies
HTML5 / CSS3 · JavaScript · React 18 · Vite · React Router 6 · Context API · Fetch API · Git/GitHub

## Lancement

1. **API** (premier terminal)
```bash
git clone https://github.com/sirineelayeb/api-films.git
cd api-films
npm install
npm start        # http://localhost:3000/movies
```
2. **Application** (second terminal)
```bash
npm install
npm run dev      # http://localhost:5173
```

> L'API du dépôt expose la ressource `/movies`. Pour changer l'adresse, copiez `.env.example` en `.env` et modifiez `VITE_API_URL`.

## Structure (organisation vue au TP 6)
```
src/
  services/filmService.js      appels fetch : getFilms, addFilm, updateFilm, deleteFilm
  context/
    FilmContext.js             createContext
    FilmProvider.jsx           films, loading, error, ajouterFilm, modifierFilm, supprimerFilm
    FavorisContext.js / FavorisProvider.jsx   favoris + localStorage (bonus)
  components/                  Navbar, FilmCard, FilmForm, FavoriButton, Message, Loader…
  pages/                     Accueil, ListeFilms, DetailsFilm, AjouterFilm, ModifierFilm, Favoris, NotFound
  utils/                       validation.js, constants.js
```
Flux : composant → Context (Provider) → service → API REST (json-server) → db.json.
Les composants n'appellent jamais `fetch()` directement.

## Routes
| Route | Page |
|---|---|
| `/` | Accueil |
| `/films` | Liste, recherche, filtre |
| `/films/:id` | Détails, modifier, supprimer (avec confirmation) |
| `/films/ajouter` | Ajout |
| `/films/modifier/:id` | Modification |
| `/favoris` | Mes favoris (bonus) |
| `*` | 404 |

## Captures d'écran
_À ajouter (accueil, liste, détails, formulaire avec erreurs, favoris)._
