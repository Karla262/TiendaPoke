// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="home">
      <h1 className="home__title">Tienda PokeMon :: Inicio</h1>
      <p className="home__intro">Bienvenidos a la tienda ejemplo. ¡Explora nuestros productos!</p>
      <Link className="home__link" to="/products">Ver productos</Link>
    </main>
  );
}
