import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import FilmProvider from "./context/FilmProvider.jsx";
import FavorisProvider from "./context/FavorisProvider.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <FilmProvider>
        <FavorisProvider>
          <App />
        </FavorisProvider>
      </FilmProvider>
    </BrowserRouter>
  </React.StrictMode>
);
