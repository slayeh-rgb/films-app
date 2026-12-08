import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { FilmsProvider } from "./context/FilmsContext.jsx";
import { FavoritesProvider } from "./context/FavoritesContext.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <FilmsProvider>
        <FavoritesProvider>
          <App />
        </FavoritesProvider>
      </FilmsProvider>
    </BrowserRouter>
  </React.StrictMode>
);
