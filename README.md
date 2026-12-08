# CinéCatalogue : gestion de films (React + Vite)

## Technologies
HTML5/CSS3, JavaScript, React 18, Vite, React Router, Context API, Fetch API, Git/GitHub.

## Lancement
1. API (dans un premier terminal) :
   ```
   git clone https://github.com/sirineelayeb/api-films.git
   cd api-films && npm install && npm start     # http://localhost:3000/films
   ```
2. Application (dans un second terminal) :
   ```
   npm install
   npm run dev                                   # http://localhost:5173
   ```

## Structure
- `src/api/` : appels REST (GET, POST, PUT, DELETE)
- `src/context/` : FilmsContext (données + CRUD) et FavoritesContext (favoris + localStorage)
- `src/components/` : Navbar, Footer, FilmCard, FilmForm, FavoriteButton
- `src/pages/` : Home, FilmsList, FilmDetails, AddFilm, EditFilm, Favorites, NotFound
- `src/utils/validation.js` : règles de validation du formulaire

## Membres
- Nom 1
- Nom 2
