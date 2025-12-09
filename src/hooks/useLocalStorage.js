// src/hooks/useLocalStorage.js
import { useState, useEffect } from "react";

export default function useLocalStorage(key, initialValue) {
  // Inicializa cargando desde localStorage SOLO UNA VEZ (función lazy)
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch (err) {
      console.error("Error leyendo localStorage", err);
      return initialValue;
    }
  });

  // Guarda EN localStorage solo cuando value cambia
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.error("Error guardando localStorage", err);
    }
  }, [key, value]); // <- esto evita loops

  return [value, setValue];
}
