// src/components/Header.jsx
import { Link } from "react-router-dom";
import "./Header.css";
import SearchBar from "./SearchBar";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { totalQty } = useCart();

  return (
    <header className="header">
      <nav className="header__nav">
        <h1 className="header__logo">Tienda PokeMon</h1>
        <ul className="header__menu">
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/products">Productos</Link></li>
          <li><Link to="/about">Acerca de nosotros</Link></li>
        </ul>

        <Link to="/cart" className="header__cart">
          Carrito ({totalQty})
        </Link>

        <SearchBar />
      </nav>
    </header>
  );
}
