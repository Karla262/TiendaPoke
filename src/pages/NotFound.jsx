// src/pages/NotFound.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="notfound">
      <h1 className="notfound__title">404 - No encontrado</h1>
      <Link to="/">Ir al inicio</Link>
    </main>
  );
}
