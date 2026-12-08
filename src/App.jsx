import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Accueil from "./pages/Accueil.jsx";
import ListeFilms from "./pages/ListeFilms.jsx";
import DetailsFilm from "./pages/DetailsFilm.jsx";
import AjouterFilm from "./pages/AjouterFilm.jsx";
import ModifierFilm from "./pages/ModifierFilm.jsx";
import Favoris from "./pages/Favoris.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/films" element={<ListeFilms />} />
          <Route path="/films/ajouter" element={<AjouterFilm />} />
          <Route path="/films/modifier/:id" element={<ModifierFilm />} />
          <Route path="/films/:id" element={<DetailsFilm />} />
          <Route path="/favoris" element={<Favoris />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
