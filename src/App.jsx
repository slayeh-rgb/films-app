import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import FilmsList from "./pages/FilmsList.jsx";
import FilmDetails from "./pages/FilmDetails.jsx";
import AddFilm from "./pages/AddFilm.jsx";
import EditFilm from "./pages/EditFilm.jsx";
import Favorites from "./pages/Favorites.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/films" element={<FilmsList />} />
          <Route path="/films/ajouter" element={<AddFilm />} />
          <Route path="/films/modifier/:id" element={<EditFilm />} />
          <Route path="/films/:id" element={<FilmDetails />} />
          <Route path="/favoris" element={<Favorites />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
