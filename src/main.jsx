// src/main.jsx
import React from "react";
import { createRoot } from "react-dom/client";
import AppRouter from "./router/AppRouter";

import "./styles/global.css";
import { CartProvider } from "./context/CartContext";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CartProvider>
      <AppRouter />
    </CartProvider>
  </React.StrictMode>
);